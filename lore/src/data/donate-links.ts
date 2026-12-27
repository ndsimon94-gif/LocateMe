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
  once: {},
  monthly: {},
};

export const hasStripeLinks = () =>
  Object.keys(STRIPE_LINKS.once).length > 0 || Object.keys(STRIPE_LINKS.monthly).length > 0 || !!STRIPE_LINKS.onceOther;
