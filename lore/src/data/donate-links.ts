/**
 * Stripe Payment Links for gifts to LORE, made in Art of Mastery's Stripe
 * account. These addresses are public: each opens Stripe's own checkout page.
 * When any are filled in, the Support page uses them (no secret key needed).
 *
 * - once[amount]:    a one-time gift of that many US dollars
 * - monthly[amount]: a monthly gift of that many US dollars
 * - onceOther:       a one-time gift where the giver types the amount on Stripe
 */
export const STRIPE_LINKS: {
  once: Record<number, string>;
  monthly: Record<number, string>;
  onceOther?: string;
} = {
  once: {
    25: "https://donate.stripe.com/cNicN54kv8xwcPIdk26AM0j",
    50: "https://donate.stripe.com/14A6oH04f6pobLEgwe6AM0k",
    100: "https://donate.stripe.com/bJe28rdV59BAaHAcfY6AM0l",
    250: "https://donate.stripe.com/00w28raITdRQ9DwbbU6AM0m",
  },
  monthly: {
    25: "https://buy.stripe.com/fZu7sLaIT1546rk6VE6AM0n",
    50: "https://buy.stripe.com/8x214n9EP5lk3f82Fo6AM0o",
    100: "https://buy.stripe.com/8x23cv4kvaFEcPIbbU6AM0p",
    250: "https://buy.stripe.com/aFafZh5oz5lkg1U7ZI6AM0q",
  },
  onceOther: "https://donate.stripe.com/28E28r9EP3dc170eo66AM0i",
};

export const hasStripeLinks = () =>
  Object.keys(STRIPE_LINKS.once).length > 0 || Object.keys(STRIPE_LINKS.monthly).length > 0 || !!STRIPE_LINKS.onceOther;
