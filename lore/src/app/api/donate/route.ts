import { SITE } from "@/data/site";
import { createCheckout, parseGift } from "@/lib/stripe";

/** Starts a Stripe Checkout for a gift and returns its address. */
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && origin !== SITE.url && !origin.endsWith("://www.lorestories.org") && process.env.NODE_ENV === "production") {
    return Response.json({ ok: false, error: "Not allowed." }, { status: 403 });
  }
  const gift = parseGift(await req.json().catch(() => null));
  if (!gift) return Response.json({ ok: false, error: "Please choose an amount between $1 and $10,000." }, { status: 400 });

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ ok: false, error: "Online giving isn’t connected yet." }, { status: 503 });
  try {
    const url = await createCheckout(key, SITE.url, gift);
    return Response.json({ ok: true, url });
  } catch (err) {
    console.error("[lore:donate] checkout failed", err instanceof Error ? err.message : err);
    return Response.json({ ok: false, error: "We couldn’t reach the payment page. Please try again." }, { status: 502 });
  }
}
