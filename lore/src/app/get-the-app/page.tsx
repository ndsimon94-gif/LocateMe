import type { Metadata } from "next";
import p from "@/components/Page.module.css";
import { Reveal } from "@/components/Reveal";
import { InstallGuide } from "./InstallGuide";

export const metadata: Metadata = {
  title: "Get the app",
  description: "Put LORE on your phone’s home screen: it opens full screen like any app, and keeps the stories you save to listen to offline.",
  alternates: { canonical: "/get-the-app" },
};

export default function GetTheAppPage() {
  return (
    <>
      <section className={`wrap ${p.hero}`}>
        <Reveal as="p" className="label label-rule">
          LORE on your phone
        </Reveal>
        <Reveal as="h1" className={`display ${p.title}`} delay={150}>
          Carry the stories <em>with you.</em>
        </Reveal>
        <Reveal className={p.intro} delay={300}>
          <p>
            Add LORE to your home screen and it opens like any other app: full screen, with its own icon. Save the stories
            you love, and listen to them anywhere, even with no signal.
          </p>
          <p>It’s free, it takes a few seconds, and there’s nothing to download from a store.</p>
        </Reveal>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <InstallGuide />
        </div>
      </section>
    </>
  );
}
