"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // The error is intentionally not logged to a third-party service until an observability provider is configured.
    void error;
  }, [error]);

  return (
    <section className="page-section container">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="page-title">A small pause.<br /><span>We’ll get there.</span></h1>
      <p className="page-intro">The page could not be displayed right now. Please try again.</p>
      <button className="button button-primary" onClick={() => reset()}>Try again <span>↻</span></button>
    </section>
  );
}
