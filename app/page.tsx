import Link from "next/link";
import { apps, getPublishedNews } from "@/lib/content";

export default function HomePage() {
  const featured = apps.filter((app) => app.featured);
  const latestNews = getPublishedNews().slice(0, 2);

  return (
    <>
      <section className="hero">
        <div className="hero-backdrop" aria-hidden="true"><div className="sun-glow" /><div className="horizon" /></div>
        <div className="container hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" /> Independent app studio</p>
          <h1>Thoughtful apps<br />for everyday life.</h1>
          <p className="hero-copy">We build modern, privacy-minded apps for iPhone, iPad and Apple Watch — designed to feel simple, useful and genuinely enjoyable.</p>
          <div className="hero-actions"><Link className="button button-primary" href="/apps">Explore our apps <span>↗</span></Link><Link className="button button-quiet" href="/about">Meet Poddy Media</Link></div>
          <div className="hero-note"><span className="note-line" /> Designed with care. Built for Apple.</div>
        </div>
        <div className="hero-index">01 <span>/</span> 04</div>
      </section>

      <section className="section container" id="apps">
        <div className="section-heading"><div><p className="eyebrow">The collection</p><h2>Our apps</h2></div><Link className="text-link" href="/apps">Discover all apps <span>↗</span></Link></div>
        <div className="app-grid">
          {featured.map((app) => (
            <article className="app-card app-card-featured" key={app.slug}>
              <div className={`app-icon ${app.accent}`}><span>{app.name === "Poddy" ? "◉" : app.name.slice(0, 1)}</span></div>
              <div className="app-card-content"><div className="card-kicker">{app.category} <span>·</span> {app.platforms.join(" · ")}</div><h3>{app.name}</h3><p>{app.tagline}</p><Link className="card-link" href={`/${app.slug}`}>Discover {app.name} <span>→</span></Link></div>
              <span className="card-orbit" aria-hidden="true" />
            </article>
          ))}
          <article className="app-card app-card-coming">
            <div className="coming-symbol">✳</div><div className="app-card-content"><div className="card-kicker">More in the works</div><h3>Good things take time.</h3><p>We’re building a growing collection of useful, considered apps.</p><Link className="card-link" href="/apps">See what’s coming <span>→</span></Link></div>
          </article>
        </div>
      </section>

      <section className="principles-band"><div className="container principles-grid">
        <div className="principle"><span className="principle-icon">⌑</span><div><h3>Privacy by design</h3><p>Your data deserves respect. We build with privacy in mind from the start.</p></div></div>
        <div className="principle"><span className="principle-icon">◈</span><div><h3>Made for Apple</h3><p>Carefully crafted for the devices you use every day.</p></div></div>
        <div className="principle"><span className="principle-icon">◎</span><div><h3>Thoughtfully simple</h3><p>Useful features, clear interfaces and no unnecessary noise.</p></div></div>
      </div></section>

      <section className="section container news-preview">
        <div className="section-heading"><div><p className="eyebrow">From the studio</p><h2>Notes & news</h2></div><Link className="text-link" href="/news">All updates <span>↗</span></Link></div>
        {latestNews.length ? <div className="news-grid">{latestNews.map((article) => <Link className="news-card" href={`/news/${article.slug}`} key={article.slug}><span className="news-meta">{article.category} · {article.date}</span><h3>{article.title}</h3><p>{article.excerpt}</p><span className="card-link">Read story →</span></Link>)}</div> : <div className="news-empty"><span className="news-empty-mark">✳</span><div><h3>A little quiet before the next chapter.</h3><p>News from the studio will appear here. Check back soon.</p></div></div>}
      </section>
      <section className="closing-cta"><div className="container closing-inner"><div><p className="eyebrow">Stay in the loop</p><h2>Good apps start<br />with good ideas.</h2></div><Link className="button button-primary" href="/about">A little about us <span>↗</span></Link></div></section>
    </>
  );
}
