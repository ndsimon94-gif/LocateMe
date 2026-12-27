import type { Metadata } from "next";
import Link from "next/link";
import p from "@/components/Page.module.css";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false },
};

/** Shown by the service worker when a page is asked for with no connection and no saved copy. */
export default function OfflinePage() {
  return (
    <section className={`wrap ${p.hero}`}>
      <p className="label label-rule">No connection</p>
      <h1 className={`display ${p.title}`}>
        This page needs <em>the road</em> back.
      </h1>
      <div className={p.intro}>
        <p>You’re offline, and this page hasn’t been kept on this device. The stories you saved are still here.</p>
        <p style={{ marginTop: "2rem" }}>
          <Link href="/saved" className="btn">
            Your saved stories
          </Link>
        </p>
      </div>
    </section>
  );
}
