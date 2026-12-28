"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { STRIPE_LINKS, hasStripeLinks } from "@/data/donate-links";
import { donateLink } from "@/lib/donate";
import styles from "./DonatePanel.module.css";

const AMOUNTS = [25, 50, 100, 250];

export function DonatePanel() {
  if (hasStripeLinks()) return <LinksPanel />;
  if (SITE.donateProvider === "stripe") return <StripePanel />;
  return <PayPalPanel />;
}

function AmountPicker({ amount, setAmount }: { amount: number | ""; setAmount: (a: number | "") => void }) {
  return (
    <div className={styles.amounts} role="group" aria-label="Amount in US dollars">
      {AMOUNTS.map((a) => (
        <button key={a} type="button" aria-pressed={amount === a} onClick={() => setAmount(a)}>
          ${a}
        </button>
      ))}
      <label className={styles.other}>
        <span className="sr-only">Another amount</span>
        <span aria-hidden="true">$</span>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={10000}
          placeholder="Other"
          value={AMOUNTS.includes(amount as number) ? "" : amount}
          onChange={(e) => setAmount(e.target.value ? Math.min(10000, Math.max(1, Math.round(Number(e.target.value)))) : "")}
        />
      </label>
    </div>
  );
}

/** Gifts through Stripe Checkout: the giver picks once or monthly and an amount, then pays on Stripe's page. */
function StripePanel() {
  const [amount, setAmount] = useState<number | "">(50);
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [thanks, setThanks] = useState(false);

  useEffect(() => {
    // Stripe sends givers back to /support/?thanks=1 after a gift.
    setThanks(new URLSearchParams(window.location.search).has("thanks"));
  }, []);

  async function give() {
    if (!amount) return setError("Please choose an amount.");
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, frequency }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (data.url) {
        window.location.assign(data.url);
        return;
      }
      setError(data.error ?? "Online giving isn’t available right now.");
    } catch {
      setError("Online giving isn’t available right now.");
    }
    setBusy(false);
  }

  if (thanks) {
    return (
      <div className={styles.panel} role="status">
        <p>Thank you. Your gift has been received, and a receipt is on its way to your email.</p>
        <button type="button" className="btn" onClick={() => setThanks(false)}>
          Give again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.freq} role="group" aria-label="How often">
        <button type="button" aria-pressed={frequency === "once"} onClick={() => setFrequency("once")}>
          Once
        </button>
        <button type="button" aria-pressed={frequency === "monthly"} onClick={() => setFrequency("monthly")}>
          Monthly
        </button>
      </div>
      <AmountPicker amount={amount} setAmount={setAmount} />
      <button type="button" className="btn btn-solid" onClick={give} disabled={busy || !amount}>
        {busy ? "Opening secure checkout…" : amount ? `Give $${amount}${frequency === "monthly" ? " a month" : ""}` : "Give"}
      </button>
      {error && (
        <p className="meta" role="alert">
          {error}
        </p>
      )}
      <p className="meta">
        Payments are handled securely by Stripe. You can give by card, or by Apple Pay or Google Pay where your device offers them
        {frequency === "monthly" ? ". A monthly gift can be cancelled at any time." : "."}
      </p>
    </div>
  );
}

/** Gifts through Stripe Payment Links: each choice opens a ready-made Stripe checkout page. */
function LinksPanel() {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [choice, setChoice] = useState<number | "other">(50);
  const [thanks, setThanks] = useState(false);
  useEffect(() => {
    setThanks(new URLSearchParams(window.location.search).has("thanks"));
  }, []);

  const table = frequency === "once" ? STRIPE_LINKS.once : STRIPE_LINKS.monthly;
  const amounts = AMOUNTS.filter((a) => table[a]);
  const other = frequency === "once" ? STRIPE_LINKS.onceOther : undefined;
  const pick = choice === "other" ? (other ? "other" : amounts[0]) : amounts.includes(choice) ? choice : amounts[0];
  const href = pick === "other" ? other : pick ? table[pick] : undefined;

  if (thanks) {
    return (
      <div className={styles.panel} role="status">
        <p>Thank you. Your gift has been received, and a receipt is on its way to your email.</p>
        <button type="button" className="btn" onClick={() => setThanks(false)}>
          Give again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.freq} role="group" aria-label="How often">
        <button type="button" aria-pressed={frequency === "once"} onClick={() => setFrequency("once")}>
          Once
        </button>
        <button type="button" aria-pressed={frequency === "monthly"} onClick={() => setFrequency("monthly")}>
          Monthly
        </button>
      </div>
      <div className={styles.amounts} role="group" aria-label="Amount in US dollars">
        {amounts.map((a) => (
          <button key={a} type="button" aria-pressed={pick === a} onClick={() => setChoice(a)}>
            ${a}
          </button>
        ))}
        {other && (
          <button type="button" aria-pressed={pick === "other"} onClick={() => setChoice("other")}>
            Other
          </button>
        )}
      </div>
      {href && (
        <a href={href} className="btn btn-solid">
          {pick === "other" ? "Choose an amount and give" : `Give $${pick}${frequency === "monthly" ? " a month" : ""}`}
        </a>
      )}
      <p className="meta">
        Payments are handled securely by Stripe. You can give by card, or by Apple Pay or Google Pay where your device offers them
        {frequency === "monthly" ? (
          <>
            . To change or stop a monthly gift at any time, <Link href="/contact?topic=supporter">write to us</Link>.
          </>
        ) : (
          "."
        )}
      </p>
    </div>
  );
}

function PayPalPanel() {
  const [amount, setAmount] = useState<number | "">(50);
  const link = donateLink(SITE.donateUrl, amount || undefined);

  if (!link) {
    return (
      <div className={styles.panel}>
        <p className="meta">
          Online giving opens soon. Until then, <Link href="/contact?topic=supporter">write to us</Link> and we’ll tell you how to give.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      {link.presetsAmount && <AmountPicker amount={amount} setAmount={setAmount} />}
      <a href={link.href} className="btn btn-solid" target="_blank" rel="noopener">
        {link.presetsAmount && amount ? `Give $${amount} with PayPal` : "Give with PayPal"}
      </a>
      <p className="meta">
        Gifts are received through the PayPal account of Art of Mastery, the nonprofit behind LORE. You can give with a card or a
        PayPal account, once or every month.
      </p>
    </div>
  );
}
