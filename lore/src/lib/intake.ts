/**
 * Shared intake for every form on the site (share a story, contact, support,
 * newsletter). Each submission is checked here, then emailed to LORE's inbox
 * (FORMS_TO_EMAIL), with Reply going straight to the person who wrote in.
 *
 * Email is sent through Cloudflare Email Routing (the SEND_EMAIL binding in
 * wrangler.jsonc), from FORMS_FROM_EMAIL on the site's own domain, so no other
 * account is needed. FORMS_TO_EMAIL must be a verified destination address in
 * Email Routing. Resend (RESEND_API_KEY) is supported as an alternative.
 *
 * Newsletter sign-ups are emailed to the inbox as well, unless MailerLite is
 * configured (MAILERLITE_API_KEY, MAILERLITE_GROUP_ID), in which case the
 * address is added to the list directly.
 *
 * If nothing is configured, the form answers 503 in production so nobody's
 * message is silently dropped; in development it is logged instead.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";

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

const SUBJECTS: Record<Kind, string> = {
  share: "New story offered",
  contact: "New message",
  support: "Support enquiry",
  newsletter: "Newsletter sign-up",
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
    const delivered =
      (kind === "newsletter" && (await subscribe(record.email, record.name))) || (await sendEmail(kind, record));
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
async function sendEmail(kind: Kind, record: Record<string, string>): Promise<boolean> {
  const from = process.env.FORMS_FROM_EMAIL;
  const to = (process.env.FORMS_TO_EMAIL ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!from || !to.length) return false;

  const oneLine = (s = "") => s.replace(/[\r\n]+/g, " ").trim();
  const who = oneLine(record.name) || oneLine(record.email);
  const replyTo = oneLine(record.email) || undefined;
  const subject = `LORE · ${SUBJECTS[kind]}${who ? ` from ${who}` : ""}`.slice(0, 200);
  const text =
    Object.entries(record)
      .map(([k, v]) => `${LABELS[k] ?? k}:\n${v}`)
      .join("\n\n") + `\n\n— Sent from the ${kind} form on the LORE website, ${new Date().toUTCString()}`;

  // 1. Cloudflare Email Routing.
  const binding = cloudflareEnv()?.SEND_EMAIL;
  if (binding) {
    await binding.send({ from: { name: "LORE website", email: from }, to, replyTo, subject, text });
    return true;
  }

  // 2. Resend.
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: `LORE website <${from}>`, to, reply_to: replyTo, subject, text }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return true;
}

/** The Worker's bindings, when running on Cloudflare (or `npm run preview`). */
function cloudflareEnv(): { SEND_EMAIL?: SendEmailBinding } | undefined {
  try {
    return getCloudflareContext().env as { SEND_EMAIL?: SendEmailBinding };
  } catch {
    return undefined; // `next dev` / `next start`
  }
}

interface SendEmailBinding {
  send(message: {
    from: string | { name: string; email: string };
    to: string | string[];
    replyTo?: string;
    subject: string;
    text: string;
  }): Promise<{ messageId: string }>;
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
