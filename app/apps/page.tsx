import type { Metadata } from "next";
import Link from "next/link";
import { getApp } from "@/lib/content";

export const metadata: Metadata = { title: "Apps", description: "Meet Poddy, the first app from Poddy Media. More is on the way." };

export default function AppsPage() {
  const poddy = getApp("poddy");
  return (
    <section className="page-section container collection-page">
      <p className="eyebrow">The beginning of the collection</p>
      <h1 className="page-title">One good idea.<br /><span>More on the way.</span></h1>
      <p className="page-intro">We make focused apps for the devices that are part of everyday life. Poddy is our first. We’re already working on what comes next.</p>
      {poddy && <Link className="collection-feature" href="/poddy"><div className="collection-icon">◉</div><div className="collection-copy"><span className="card-kicker">01 / AUDIO · IPHONE & IPAD</span><h2>Poddy</h2><p>A calmer way to listen. A podcast player designed around the way you listen, with the details in the right place.</p><span className="card-link">Explore Poddy <span>→</span></span></div><span className="collection-arrow">↗</span></Link>}
      <div className="future-panel"><div className="future-mark">✳</div><div><span className="card-kicker">THE STUDIO IS JUST GETTING STARTED</span><h2>More apps are on their way.</h2><p>We have more ideas in the works. When they’re ready, you’ll find them here.</p></div><span className="future-count">02 — ∞</span></div>
    </section>
  );
}
