import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedNews } from "@/lib/content";

export const metadata: Metadata = { title: "News", description: "News and notes from the Poddy Media studio." };
export default function NewsPage() {
  const articles = getPublishedNews();
  return <section className="page-section container"><p className="eyebrow">From the studio</p><h1 className="page-title">News, notes<br /><span>and new beginnings.</span></h1><p className="page-intro">Product updates, studio notes and a closer look at what we’re working on.</p>{articles.length ? <div className="news-grid news-grid-page">{articles.map((article) => <Link className="news-card" href={`/news/${article.slug}`} key={article.slug}><span className="news-meta">{article.category} · {article.date}</span><h2>{article.title}</h2><p>{article.excerpt}</p><span className="card-link">Read story →</span></Link>)}</div> : <div className="news-empty"><span className="news-empty-mark">✳</span><div><h3>Nothing to report. Yet.</h3><p>We’re working on the next chapter. New stories will find their way here soon.</p></div></div>}</section>;
}
