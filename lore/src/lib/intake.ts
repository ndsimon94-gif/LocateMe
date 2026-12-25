/**
 * Shared intake for every form on the site (share a story, contact, support,
 * newsletter). Each submission is checked here, then delivered:
 *
 * - share, contact, support → an email to LORE's inbox, sent through Resend
 *   (RESEND_API_KEY, FORMS_FROM_EMAIL, FORMS_TO_EMAIL). Replies go straight to
 *   the person who wrote in.
 * - newsletter → added to the MailerLite list
 *   (MAILERLITE_API_KEY, MAILERLITE_GROUP_ID).
 *
 * These are server-side secrets (wrangler secrets on Cloudflare), never
 * NEXT_PUBLIC_ values. If a destination isn't configured, the form answers 503
 * in production so nobody's message is silently dropped; in development it is
 * logged instead.
 */

type Kind = "share" | "contact" | "support" | "newsletter";

const LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  title: "Story title",
  storyteller: "Storyteller",
  relationship: "Relationship to the storyteller",
  community: "Community",
  country: "Country",
  language: "Language",
  story: "The story",
  why: "Why it matters",
  recording: "Recording",
  protocols: "Cultural protocols",
  public: "May be shared publicly",
  topic: "Topic",
  message: "Message",
  path: "Sent from page",
};

const SUBJECTS: Record<Exclude<Kind, "newsletter">, string> = {
  share: "New story offered",
  contact: "New message",
  support: "Support enquiry",
};

const MAX_BODY = 64 * 1024;

export async function handleIntake(kind: Kind, req: Request, required: string[]) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) {
    return Response.json({ ok: false, error: "Too long." }, { status: 413 });
  }
  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return Response.json({ ok: false, error: "Could not read the form." }, { status: 400 });
  }
  // Honeypot: real people never fill this in.
  if (data.get("website")) return Response.json({ ok: true });

  const record: Record<string, string> = {};
  for (const [k, v] of data.entries()) if (typeof v === "string" && k !== "website") record[k] = v.slice(0, 5000);

  const missing = required.filter((f) => !record[f]?.trim());
  if (missing.length) return Response.json({ ok: false, missing }, { status: 422 });
  if (record.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) {
    return Response.json({ ok: false, missing: ["email"] }, { status: 422 });
  }

  try {
    const delivered = kind === "newsletter" ? await subscribe(record.email, record.name) : await sendEmail(kind, record);
    if (delivered) return Response.json({ ok: true });
  } catch (err) {
    console.error(`[lore:${kind}] delivery failed`, err instanceof Error ? err.message : err);
    return Response.json({ ok: false, error: "Could not send right now." }, { status: 502 });
  }

  // Not configured.
  console.info(`[lore:${kind}] no destination configured`, { fields: Object.keys(record) });
  if (process.env.NODE_ENV === "production") {
    return Response.json({ ok: false, error: "Not connected yet." }, { status: 503 });
  }
  return Response.json({ ok: true });
}

/** Sends the submission to LORE's inbox. Returns false if email isn't configured. */
async function sendEmail(kind: Exclude<Kind, "newsletter">, record: Record<string, string>): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM_EMAIL;
  const to = process.env.FORMS_TO_EMAIL;
  if (!key || !from || !to) return false;

  const oneLine = (s = "") => s.replace(/[\r\n]+/g, " ").trim();
  const who = oneLine(record.name) || oneLine(record.email);
  const body = Object.entries(record)
    .map(([k, v]) => `${LABELS[k] ?? k}:\n${v}`)
    .join("\n\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: oneLine(record.email) || undefined,
      subject: `LORE · ${SUBJECTS[kind]}${who ? ` from ${who}` : ""}`.slice(0, 200),
      text: `${body}\n\n— Sent from the ${kind} form on the LORE website, ${new Date().toUTCString()}`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return true;
}

/** Adds the address to the newsletter list. Returns false if MailerLite isn't configured. */
async function subscribe(email: string, name?: string): Promise<boolean> {
  const key = process.env.MAILERLITE_API_KEY;
  const group = process.env.MAILERLITE_GROUP_ID;
  if (!key) return false;

  const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      email: email.trim(),
      ...(name?.trim() ? { fields: { name: name.trim() } } : {}),
      ...(group ? { groups: [group] } : {}),
    }),
  });
  if (!res.ok) throw new Error(`MailerLite ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return true;
}
