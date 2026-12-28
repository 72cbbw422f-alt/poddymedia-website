import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://poddymedia.app"),
  title: {
    default: "Poddy Media — Thoughtful apps for everyday life",
    template: "%s — Poddy Media"
  },
  description: "We build modern, privacy-minded apps for Apple devices — designed to be simple, useful and enjoyable.",
  openGraph: {
    type: "website",
    siteName: "Poddy Media",
    title: "Poddy Media — Thoughtful apps for everyday life",
    description: "Thoughtful apps for everyday life."
  }
};

const nav = [
  { href: "/apps", label: "Apps" },
  { href: "/news", label: "News" },
  { href: "/support", label: "Support" },
  { href: "/about", label: "About" }
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand" aria-label="Poddy Media home">
              <span className="brand-mark">P</span>
              <span>Poddy Media</span>
            </Link>
            <nav className="main-nav" aria-label="Main navigation">
              {nav.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
            </nav>
            <Link className="header-cta" href="/apps" aria-label="Explore apps">Explore <span aria-hidden="true">↗</span></Link>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="footer-main">
            <div className="footer-brand">
              <Link href="/" className="brand"><span className="brand-mark">P</span><span>Poddy Media</span></Link>
              <p>Apps for everyday life.</p>
            </div>
            <div className="footer-column"><strong>Explore</strong><Link href="/apps">All apps</Link><Link href="/news">News</Link></div>
            <div className="footer-column"><strong>Company</strong><Link href="/about">About</Link><Link href="/support">Contact & support</Link></div>
            <div className="footer-column"><strong>Legal</strong><Link href="/privacy">Privacy</Link></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Poddy Media. All rights reserved.</span><span>Made for everyday life.</span></div>
        </footer>
      </body>
    </html>
  );
}
