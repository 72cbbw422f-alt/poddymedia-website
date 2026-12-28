import type { Metadata } from "next";
import Link from "next/link";
import { getApp } from "@/lib/content";

export const metadata: Metadata = { title: "Poddy", description: "A calmer way to listen. Discover Poddy, a thoughtful podcast player." };
export default function PoddyPage() {
  const app = getApp("poddy");
  if (!app) return <section className="page-section container"><h1>Product not found</h1><Link href="/apps">Back to apps</Link></section>;
  return <section className="product-hero"><div className="container product-layout"><div><p className="eyebrow">An app by Poddy Media · Audio</p><div className="app-icon violet product-icon"><span>◉</span></div><h1>{app.name}<br /><span>{app.tagline}</span></h1><p className="page-intro">{app.description}</p><span className="status-pill">{app.status === "available" ? "Available" : "In development"}</span><div className="hero-actions"><Link className="button button-primary" href="/support">Get in touch <span>↗</span></Link><Link className="button button-quiet" href="/apps">All apps</Link></div></div><div className="product-art" aria-label="Abstract purple podcast artwork"><div className="product-art-ring ring-one" /><div className="product-art-ring ring-two" /><div className="product-art-core">◉</div><span className="product-art-caption">LISTEN<br />YOUR WAY</span></div></div></section>;
}
