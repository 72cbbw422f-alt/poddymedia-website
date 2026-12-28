import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy", description: "Privacy information for the Poddy Media website and apps." };
export default function PrivacyPage() {
  return (
    <section className="page-section container">
      <p className="eyebrow">Your privacy matters</p>
      <h1 className="page-title">Privacy, by<br /><span>design and default.</span></h1>
      <div className="prose-block">
        <p>We are preparing the privacy information for the Poddy Media website and its apps. The final notice will explain what information is collected, why it is used, how long it is retained and how people can exercise their rights.</p>
        <p>This page is not yet the final privacy notice. Before public launch, it must be completed to reflect the actual hosting provider, analytics, cookies, support channels, app data practices and applicable data-protection requirements.</p>
      </div>
    </section>
  );
}
