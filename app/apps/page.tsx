import type { Metadata } from "next";
import Link from "next/link";
import { apps } from "@/lib/content";

export const metadata: Metadata = { title: "Our apps", description: "Explore the apps created by Poddy Media." };

export default function AppsPage() {
  return <section className="page-section container"><p className="eyebrow">The collection</p><h1 className="page-title">Apps made to<br /><span>make life simpler.</span></h1><p className="page-intro">A growing collection of thoughtful tools for the Apple ecosystem. Each one is designed with a clear purpose and care in the details.</p><div className="app-list">{apps.map((app) => <article className="app-row" key={app.slug}><div className={`app-icon ${app.accent}`}><span>◉</span></div><div className="app-row-copy"><span className="card-kicker">{app.category} · {app.platforms.join(" · ")}</span><h2>{app.name}</h2><p>{app.description}</p></div><div className="app-row-action"><span className="status-pill">{app.status === "available" ? "Available" : "In development"}</span><Link className="card-link" href={`/${app.slug}`}>Learn more →</Link></div></article>)}</div></section>;
}
