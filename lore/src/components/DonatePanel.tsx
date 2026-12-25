"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/data/site";
import { donateLink } from "@/lib/donate";
import styles from "./DonatePanel.module.css";

const AMOUNTS = [25, 50, 100, 250];

export function DonatePanel() {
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
      {link.presetsAmount && (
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
              placeholder="Other"
              value={AMOUNTS.includes(amount as number) ? "" : amount}
              onChange={(e) => setAmount(e.target.value ? Math.max(1, Math.round(Number(e.target.value))) : "")}
            />
          </label>
        </div>
      )}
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
