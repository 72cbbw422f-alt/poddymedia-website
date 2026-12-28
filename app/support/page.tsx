import type { Metadata } from "next";
export const metadata: Metadata = { title: "Support", description: "Get help with Poddy Media apps." };
export default function SupportPage() {
  return (
    <section className="page-section container">
      <p className="eyebrow">We’re here to help</p>
      <h1 className="page-title">Support, without<br /><span>the runaround.</span></h1>
      <p className="page-intro">Have a question, found a problem or want to share an idea? Support contact details will be published here before launch.</p>
      <div className="contact-panel">
        <span className="principle-icon">✉</span>
        <div><h2>Contact Poddy Media</h2><p>We’re preparing a dedicated support channel for product questions and feedback.</p></div>
      </div>
    </section>
  );
}
