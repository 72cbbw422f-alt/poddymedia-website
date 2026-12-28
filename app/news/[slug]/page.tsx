import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsArticle, getPublishedNews } from "@/lib/content";

export const dynamicParams = false;
export async function generateStaticParams(): Promise<Array<{ slug: string }>> { return getPublishedNews().map((article) => ({ slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  return article ? { title: article.title, description: article.excerpt } : { title: "Story not found" };
}
export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  if (!article) notFound();
  return <article className="article-page container"><Link className="text-link" href="/news">← Back to news</Link><p className="eyebrow article-eyebrow">{article.category} · {article.date}</p><h1>{article.title}</h1><p className="article-lead">{article.excerpt}</p><div className="article-body">{article.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></article>;
}
