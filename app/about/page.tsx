import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "../components/JsonLd";
import { officialSocialProfileUrls } from "../components/SocialLinks";

const title = "About Our Korean Sauce & Kimchi Factory in Qingdao";
const description = "Qingdao Deesheng Hengxin Food Co., Ltd. manufactures Korean-style sauces, kimchi, chili powder and frozen vegetables in Pingdu, Qingdao, China.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", title, description, url: "https://deesheng.food/about/", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const data = { "@context": "https://schema.org", "@type": "Organization", "@id": "https://deesheng.food/#organization", name: "Qingdao Deesheng Hengxin Food Co., Ltd.", alternateName: "Deesheng Food", description, url: "https://deesheng.food/", logo: "https://deesheng.food/media/deesheng-ds-logo.png", email: "info@deesheng.food", telephone: "+86-156-2108-9573", contactPoint: { "@type": "ContactPoint", name: "Kevin Wang", contactType: "export sales", url: "https://deesheng.food/contact/", email: "info@deesheng.food", telephone: "+86-156-2108-9573", availableLanguage: ["English", "Chinese"], areaServed: "Worldwide" }, address: { "@type": "PostalAddress", streetAddress: "Shanghetou Village, Baishahe Street Agency", addressLocality: "Pingdu, Qingdao", addressRegion: "Shandong", postalCode: "266700", addressCountry: "CN" }, sameAs: ["https://qd-deesheng.en.made-in-china.com/", ...officialSocialProfileUrls] };
  return (
    <main>
      <JsonLd data={data} />
      <section className="about-hero"><div className="shell"><p className="eyebrow eyebrow-light">Qingdao · China · Global export</p><h1>Our Korean sauce and kimchi factory in Qingdao.</h1></div></section>
      <section className="section shell about-intro"><div><p className="eyebrow">Who we are</p><h2>Deesheng Food in Pingdu, China.</h2></div><div><p>{description}</p><p>We supply importers, distributors, restaurant suppliers and private-label brands. Tell us whether you need a retail pack, a foodservice format or an ingredient for further processing.</p></div></section>
      <section className="shell about-values"><article><span>01</span><h2>Commercial clarity</h2><p>We confirm product, pack, quantity, channel and trade term before turning a conversation into a quotation.</p></article><article><span>02</span><h2>Factory-backed answers</h2><p>Product questions are tied to actual manufacturing, specifications and available export formats.</p></article><article><span>03</span><h2>Long-term range building</h2><p>For repeat orders, we review the agreed recipe, pack and label against your brief.</p></article></section>
      <section className="section shell"><div className="about-facts"><div><strong>Qingdao</strong><span>Manufacturing and export base</span></div><div><strong>Product lines</strong><span>Sauces and pastes, kimchi, chili seasonings and frozen vegetables</span></div><div><strong>Documents</strong><span><Link className="text-link" href="/quality-certifications/">Review certificates and scope →</Link></span></div><div><strong>B2B only</strong><span>Importers, distributors, foodservice and brands</span></div></div></section>
      <section className="section shell entity-facts"><div><p className="eyebrow">Company identity</p><h2>Factory-backed export support.</h2><p>Deesheng Food presents the export product portfolio of Qingdao Deesheng Hengxin Food Co., Ltd. for overseas importers, distributors, foodservice buyers and private-label projects. Product, certificate, sample and quotation requests are coordinated through the export contact team.</p></div><dl><div><dt>Manufacturer</dt><dd>Qingdao Deesheng Hengxin Food Co., Ltd.</dd></div><div><dt>Export-facing name</dt><dd>Deesheng Food</dd></div><div><dt>Manufacturing location</dt><dd>Pingdu, Qingdao, Shandong, China</dd></div><div><dt>Export inquiry website</dt><dd><a href="https://deesheng.food/">deesheng.food</a></dd></div></dl></section>
      <section className="section section-tint"><div className="shell about-portfolio"><div><p className="eyebrow">Our portfolio</p><h2>Four focused product lines.</h2><p>Build a practical Korean food range with one export conversation.</p><Link className="button button-dark" href="/products/">Explore all products</Link></div><div className="about-portfolio-list"><Link href="/products/korean-sauces/"><span>01</span>Korean sauces &amp; gochujang<b>→</b></Link><Link href="/products/kimchi/"><span>02</span>Korean kimchi<b>→</b></Link><Link href="/products/chili-seasonings/"><span>03</span>Chili powder &amp; seasonings<b>→</b></Link><Link href="/products/frozen-vegetables/"><span>04</span>Frozen vegetables<b>→</b></Link></div></div></section>
      <section className="section shell"><div className="cta-panel"><div><p className="eyebrow eyebrow-light">Speak with export sales</p><h2>Which product are you sourcing?</h2></div><div><p>Include your pack size, estimated quantity per item and destination market. Tell us whether you need a sample, a quotation or a private-label review.</p><Link className="button button-light" href="/contact/">Contact Deesheng Food ↗</Link></div></div></section>
    </main>
  );
}
