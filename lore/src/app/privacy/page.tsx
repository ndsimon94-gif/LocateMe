import type { Metadata } from "next";
import Link from "next/link";
import p from "@/components/Page.module.css";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What LORE does with the details you send through this site: we use them only to answer you, and never sell or share them for advertising.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className={`wrap ${p.hero}`}>
        <Reveal as="p" className="label label-rule">
          Privacy
        </Reveal>
        <Reveal as="h1" className={`display ${p.title}`} delay={150}>
          What we do with what you send.
        </Reveal>
        <Reveal className={p.intro} delay={300}>
          <p>Short version: we use your details only to answer you, and we never sell or share them for advertising.</p>
        </Reveal>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className={`wrap ${p.prose}`} style={{ maxWidth: "44rem" }}>
          <h2>What we collect</h2>
          <p>
            Only what you type into a form. When you <Link href="/share">share a story</Link> or{" "}
            <Link href="/contact">write to us</Link>, that is your name, your email address and your message. When you
            sign up for letters from the archive, it is your email address.
          </p>
          <h2>What we do with it</h2>
          <p>
            Story and contact messages arrive in LORE’s inbox, where a person reads them and replies. Nothing you send is
            published on the site unless we have talked with you, and with the storyteller, and you have agreed.
          </p>
          <p>
            Newsletter addresses are kept on our mailing list and used only for the occasional letter when new stories
            arrive. Every letter has a link to unsubscribe.
          </p>
          <h2>Stories you save</h2>
          <p>
            When you save a story to listen offline, it is kept in your own browser on your device, along with a list of
            what you saved. None of it is sent to us. Remove a story from <Link href="/saved">Saved stories</Link>, or clear
            the site’s data in your browser, and it is gone.
          </p>
          <h2>Who handles it for us</h2>
          <p>
            The site runs on Cloudflare, which also delivers form messages to our inbox. If we later use a
            separate service for the mailing list, it will handle your address only to send our letters.
          </p>
          <h2>What we don’t do</h2>
          <p>
            We don’t sell or rent your details, show ads, or use advertising or tracking cookies. We don’t count views or
            build profiles of what you watch.
          </p>
          <h2>Your choices</h2>
          <p>
            You can ask us at any time to see, correct or delete what we hold about you. Write to{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
