import type { Metadata } from "next";
import p from "@/components/Page.module.css";
import { SavedList } from "./SavedList";

export const metadata: Metadata = {
  title: "Saved stories",
  description: "Stories saved on this device, to listen to with no connection.",
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <>
      <section className={`wrap ${p.hero}`} style={{ paddingBottom: "clamp(2rem, 5vw, 4rem)" }}>
        <p className="label label-rule">On this device</p>
        <h1 className={`display ${p.title}`}>
          Saved <em>stories</em>
        </h1>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SavedList />
        </div>
      </section>
    </>
  );
}
