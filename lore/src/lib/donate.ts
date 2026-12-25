/**
 * Builds the link to LORE's donation checkout. Gifts go through Art of
 * Mastery's PayPal. Set NEXT_PUBLIC_DONATE_URL to one of PayPal's own links:
 *
 *   https://www.paypal.com/donate/?hosted_button_id=XXXX   (a PayPal Donate button)
 *   https://www.paypal.com/donate/?business=XXXX           (the account's donate page)
 *   https://www.paypal.me/name                             (a PayPal.Me link)
 *
 * The amount chosen on the site is passed along where PayPal allows it
 * (business and PayPal.Me links). With a Donate button, the giver enters it on
 * PayPal. PayPal's donate page offers "make this a monthly donation" itself.
 */
export type DonateLink = { href: string; presetsAmount: boolean } | null;

export function donateLink(base: string | undefined, amount?: number): DonateLink {
  if (!base) return null;
  let url: URL;
  try {
    url = new URL(base);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, "");
  if (url.protocol !== "https:" || !["paypal.com", "paypal.me"].includes(host)) return null;

  if (host === "paypal.me") {
    const name = url.pathname.split("/").filter(Boolean)[0];
    if (!name) return null;
    return { href: `https://www.paypal.me/${name}${amount ? `/${amount}USD` : ""}`, presetsAmount: true };
  }
  if (url.searchParams.get("business")) {
    if (amount) url.searchParams.set("amount", String(amount));
    if (!url.searchParams.get("currency_code")) url.searchParams.set("currency_code", "USD");
    url.searchParams.set("no_recurring", "0");
    if (!url.searchParams.get("item_name")) url.searchParams.set("item_name", "LORE (Living Oral Record Exchange)");
    return { href: url.toString(), presetsAmount: true };
  }
  return { href: url.toString(), presetsAmount: false };
}
