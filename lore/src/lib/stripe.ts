/**
 * Creates a Stripe Checkout page for a gift to LORE. Gifts are one-time or
 * monthly, in whole US dollars. Needs the secret STRIPE_SECRET_KEY (a
 * restricted key with write access to Checkout Sessions is enough).
 */
export const MIN_GIFT = 1;
export const MAX_GIFT = 10000;

export type Frequency = "once" | "monthly";

export function parseGift(body: unknown): { amount: number; frequency: Frequency } | null {
  if (!body || typeof body !== "object") return null;
  const { amount, frequency } = body as Record<string, unknown>;
  const n = typeof amount === "number" ? amount : Number(amount);
  if (!Number.isInteger(n) || n < MIN_GIFT || n > MAX_GIFT) return null;
  if (frequency !== "once" && frequency !== "monthly") return null;
  return { amount: n, frequency };
}

/** Stripe's form encoding for the Checkout Sessions API. */
function form(params: Record<string, string | number>) {
  const f = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) f.append(k, String(v));
  return f;
}

export async function createCheckout(
  key: string,
  site: string,
  gift: { amount: number; frequency: Frequency },
): Promise<string> {
  const monthly = gift.frequency === "monthly";
  const params: Record<string, string | number> = {
    mode: monthly ? "subscription" : "payment",
    success_url: `${site}/support/?thanks=1#donate`,
    cancel_url: `${site}/support/#donate`,
    "line_items[0][quantity]": 1,
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][unit_amount]": gift.amount * 100,
    "line_items[0][price_data][product_data][name]": monthly
      ? "Monthly gift to LORE (Living Oral Record Exchange)"
      : "Gift to LORE (Living Oral Record Exchange)",
    "metadata[source]": "lorestories.org",
    "metadata[frequency]": gift.frequency,
  };
  if (monthly) {
    params["line_items[0][price_data][recurring][interval]"] = "month";
    params["subscription_data[metadata][source]"] = "lorestories.org";
  } else {
    params.submit_type = "donate";
    params["payment_intent_data[description]"] = "Gift to LORE";
    params["payment_intent_data[metadata][source]"] = "lorestories.org";
  }
  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: form(params),
  });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: { message?: string } };
  if (!res.ok || !data.url) throw new Error(data.error?.message ?? `Stripe answered ${res.status}`);
  return data.url;
}
