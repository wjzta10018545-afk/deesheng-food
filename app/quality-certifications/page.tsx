import type { Metadata } from "next";
import Link from "next/link";
import { BuyerFaqLink } from "../components/BuyerFaqLink";
import { JsonLd } from "../components/JsonLd";

const title = "Food Safety Certificates & Export Documents";
const description = "Check the scope of BRCGS, HACCP, SHC HALAL and OU Kosher documents for a product from Deesheng Food in Qingdao, China. Request a review for your market.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/quality-certifications/" },
  openGraph: { type: "website", title, description, url: "https://deesheng.food/quality-certifications/", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

const certifications = [
  ["BRCGS Food Safety", "Site certificate", "Compare the manufacturer and site address on the current certificate with the plant making your order. Check the scope, grade and expiry date."],
  ["HACCP", "Food safety controls", "Ask which processing steps the document covers and how they apply to your product."],
  ["SHC HALAL", "Product scope", "Match the formula and manufacturing site to the current certificate annex. Request a new check if your private-label recipe changes."],
  ["OU Kosher", "Product review", "Ask whether your selected product and brand are covered. Confirm permission to use the mark before approving artwork."],
];

const otherChecks = [
  ["Facility registration", "U.S. FDA", "Ask for the registration details for the manufacturing site. Facility registration does not mean FDA approval of the product."],
  ["Social audit", "SMETA", "Ask which facility was audited, when the audit took place and what the report covers."],
  ["Destination requirements", "Indonesia · BPJPH", "Have your importer check the current local requirements for the exact product, brand and manufacturing site."],
  ["Industry reference", "ASTA color testing", "For chili powder, agree on the color test method and request a result for the relevant lot. This is a product measurement."],
];

const certificateDocumentPreviews = [
  { name: "BRCGS Grade A", image: "/media/certificate-previews/brcgs-document.webp" },
  { name: "HACCP", image: "/media/certificate-previews/haccp-document.webp" },
  { name: "SHC HALAL", image: "/media/certificate-previews/shc-halal-document.webp" },
  { name: "OU Kosher", image: "/media/certificate-previews/ou-kosher-document.webp" },
];

export default function QualityPage() {
  const data = { "@context": "https://schema.org", "@graph": [
    { "@type": "AboutPage", name: title, description, url: "https://deesheng.food/quality-certifications/", about: certifications.map(([name]) => ({ "@type": "DefinedTerm", name })), mentions: otherChecks.map(([, name]) => ({ "@type": "DefinedTerm", name })) },
    { "@type": "Certification", name: "SHC HALAL Certification - Qingdao Deesheng Hengxin Food Co., Ltd.", issuedBy: { "@type": "Organization", name: "Shandong Halal Certification Service (SHC)" }, url: "https://deesheng.food/halal-korean-sauce-manufacturer/" },
  ] };
  return (
    <main>
      <JsonLd data={data} />
      <section className="inner-hero shell"><div><p className="eyebrow">Deesheng Food · Qingdao, China</p><h1>Food safety certificates and export documents.</h1></div><div className="inner-hero-aside"><p>Tell us your product, pack size, estimated quantity and destination market. We’ll check which documents apply to the formula and manufacturing site.</p><Link className="button button-primary" href="/contact/?product=documents">Request a document review</Link></div></section>
      <section className="quality-proof-section">
        <div className="shell">
          <div className="quality-proof-heading">
            <div>
              <p className="eyebrow eyebrow-light">Supplier qualification</p>
              <h2>What should your purchasing team check?</h2>
            </div>
            <p>
              These previews identify the documents you can ask about. Check the issuer, site, date and scope
              on a current copy before approving a supplier or label.
            </p>
          </div>

          <div className="quality-page-proof">
            <div className="quality-certificate-visual">
              <div className="quality-document-grid" aria-label="Selected Deesheng Food certification document previews">
                {certificateDocumentPreviews.map((certificate) => (
                  <figure key={certificate.name}>
                    <img
                      src={certificate.image}
                      alt={`${certificate.name} certificate preview`}
                      width="400"
                      height="500"
                    />
                    <figcaption>{certificate.name}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="quality-document-access">
                <div>
                  <span>Protected document access</span>
                  <strong>Request the current copy</strong>
                  <p>We check the buyer, product and project before sharing available signed copies.</p>
                </div>
                <Link className="text-link" href="/contact/?product=documents">
                  Request current documents <b aria-hidden="true">↗</b>
                </Link>
              </div>
            </div>

            <div className="quality-assurance-visual">
              {otherChecks.map(([kind, name, detail]) => (
                <div className="quality-assurance-caption" key={name}>
                  <span>{kind}</span>
                  <strong>{name}</strong>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section shell"><div className="cert-grid">{certifications.map(([name, label, description]) => <article key={name}><span>{label}</span><h2>{name}</h2><p>{description}</p></article>)}</div><div className="halal-proof-line"><div><span>HALAL product evidence</span><strong>Check the recipe against the current SHC annex</strong></div><div><Link className="text-link" href="/halal-korean-sauce-manufacturer/">Review the sauce scope →</Link><Link className="text-link" href="/contact/?product=halal-documents">Request documents ↗</Link></div></div></section>
      <section className="section section-tint"><div className="shell quality-system"><div><p className="eyebrow">Buyer due diligence</p><h2>Match each document to the order.</h2><p>For a qualified project, we align the relevant documentation with the selected product and destination-market requirements.</p></div><ol><li><span>01</span><div><h3>Company & factory</h3><p>Business identity, factory profile and available audit or certification documents.</p></div></li><li><span>02</span><div><h3>Product specification</h3><p>Ingredients, allergens, packing, storage, shelf life and technical parameters by product.</p></div></li><li><span>03</span><div><h3>Label review</h3><p>Buyer artwork and destination-market information are checked before print and production.</p></div></li><li><span>04</span><div><h3>Shipment documents</h3><p>Commercial and packing documents are prepared against the confirmed order and trade term.</p></div></li></ol></div></section>
      <section className="section shell"><div className="cta-panel"><div><p className="eyebrow eyebrow-light">Qualifying a supplier?</p><h2>Tell us the exact product and destination.</h2></div><div><p>Include the pack size, estimated quantity and any document your importer requires.</p><Link className="button button-light" href="/contact/?product=documents">Request documents ↗</Link></div></div></section>
      <BuyerFaqLink topic="quality" />
    </main>
  );
}
