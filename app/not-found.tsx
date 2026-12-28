import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-section container">
      <p className="eyebrow">404 · Page not found</p>
      <h1 className="page-title">This page took<br /><span>a different turn.</span></h1>
      <p className="page-intro">The page may have moved or the address may be incorrect.</p>
      <Link className="button button-primary" href="/">Back to home <span>↗</span></Link>
    </section>
  );
}
