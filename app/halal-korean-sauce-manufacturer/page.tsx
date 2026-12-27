import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "../components/JsonLd";
import { ExportContact } from "../components/ExportContact";

const title = "Halal Korean Sauce Manufacturer in China | Gochujang & OEM";
const description =
  "Compare gochujang tubs, 14 kg cartons and soy garlic fried chicken sauce pouches. Request SHC halal documents for your formula, factory and destination.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "HALAL Korean sauce manufacturer",
    "HALAL sauce supplier China",
    "HALAL gochujang manufacturer",
    "Korean sauce OEM supplier",
    "private label Korean sauce",
  ],
  alternates: { canonical: "/halal-korean-sauce-manufacturer/" },
  openGraph: {
    type: "website",
    title,
    description,
    url: "https://deesheng.food/halal-korean-sauce-manufacturer/",
    images: [{ url: "/media/fried-chicken-sauces.webp", alt: "Deesheng Food Korean fried chicken sauces" }],
  },
  twitter: { card: "summary_large_image", images: ["/media/fried-chicken-sauces.webp"] },
};

const sauceGroups = [
  {
    title: "Korean pastes & basic sauces",
    items: [
      "Chili Sauce / Gochujang / Red Pepper Paste",
      "Chun Jang",
      "Garlic Sauce",
      "Soybean Paste / Doenjang",
      "Sweet & Spicy Sauce",
      "Honey Mustard Sauce",
    ],
  },
  {
    title: "Fried chicken system",
    items: [
      "Fried Chicken Sauce - Soy Garlic",
      "Fried Chicken Sauce - Spicy",
      "Fried Chicken Sauce - Super Spicy",
      "Milk Cheese Fried Chicken Sauce",
      "Yangnyeum Sauce",
      "Fried Chicken Marinade & Coating Powder",
    ],
  },
  {
    title: "Rice, noodle & street-food sauces",
    items: [
      "Stone Pot Bibimbap Sauce - Classic",
      "Stone Pot Bibimbap Sauce - Not Spicy",
      "Tteokbokki Sauce",
      "Jajangmyun Sauce - Normal / Slightly Spicy",
      "Japchae Sauce",
      "Turkey Noodle Sauce - Classic / Milk Flavored",
    ],
  },
  {
    title: "Soup, stew & cooking sauces",
    items: [
      "Dakgalbi Sauce",
      "Kimchi Sauce",
      "Military Hotpot Sauce",
      "Tender Tofu Soup Sauce",
      "Yukgaejang / Spicy Beef Soup Sauce",
      "Spicy Chicken Claw Sauce",
    ],
  },
];

const faqs = [
  {
    question: "Who can check halal certification for Korean gochujang made in China?",
    answer: "Contact Kevin Wang at Deesheng Food in Qingdao. The SHC annex names gochujang. Send your destination, recipe and pack to check current coverage for the manufacturing site and the product you want to buy.",
  },
  {
    question: "Which Korean sauces are listed in the SHC halal certificate annex?",
    answer:
      "The annex for Qingdao Deesheng Hengxin Food Co., Ltd. lists gochujang, soy garlic and spicy fried chicken sauces, classic and non-spicy bibimbap sauces, tteokbokki sauce and other named products. Ask for the current entry for your exact recipe and manufacturing site.",
  },
  {
    question: "What should I request for a 14 kg gochujang order?",
    answer:
      "Specify the 14 kg foodservice carton, standard or extra-hot recipe, estimated cartons and destination. Request the matching product specification and halal documents. Confirm the inner packaging and label before approving the order.",
  },
  {
    question: "Can I use a halal mark on a private-label sauce?",
    answer:
      "Ask us to check the finished recipe and production site against the current documents. Have your importer confirm the destination requirements and permission to use the mark before printing labels. A change to the ingredients needs a separate review.",
  },
  {
    question: "Is Korean garlic sauce the same as ssamjang?",
    answer:
      "Deesheng lists Korean Garlic Sauce as a distinct product. If you need ssamjang, send the intended use and your ingredient requirements so we can check the recipe and documentation separately.",
  },
  {
    question: "Does the soy garlic fried chicken sauce entry cover plain soy sauce or Korean garlic sauce?",
    answer: "No. The SHC annex lists Fried Chicken Sauce - Soy Garlic and Garlic Sauce separately. If you need plain soy sauce, send your specification so we can check availability and halal documentation for that product before you place an order.",
  },
  {
    question: "Can I use honey mustard sauce documents for a soy mustard sauce inquiry?",
    answer: "No. The annex names Honey Mustard Sauce. For soy mustard, send a reference label or ingredient list and the intended use. Ask us to confirm whether a matching recipe is available and which documents apply before selecting a sample.",
  },
  {
    question: "How do I check halal coverage for each SKU before samples ship?",
    answer: "List each flavor, recipe and pack separately. Ask Kevin Wang to match each sample to a product specification, manufacturing site and current certificate annex entry. Have your importer check recognition of the certifying body in your market. Confirm sample availability, charges and freight to your delivery address before dispatch.",
  },
  {
    question: "What do I need for a sample and wholesale quote?",
    answer:
      "Send the sauce name, country, sales channel, pack and estimated cartons per item. For 1 kg soy garlic fried chicken sauce, specify 10 or 12 pouches per carton. Ask for sample terms, the minimum order for that pack and any documents your importer needs.",
  },
];

export default function HalalSaucePage() {
  const selectedProducts = sauceGroups.flatMap((group) => group.items);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://deesheng.food/halal-korean-sauce-manufacturer/#webpage",
        url: "https://deesheng.food/halal-korean-sauce-manufacturer/",
        name: title,
        description,
        about: { "@id": "https://deesheng.food/#organization" },
      },
      {
        "@type": "Organization",
        "@id": "https://deesheng.food/#organization",
        name: "Qingdao Deesheng Hengxin Food Co., Ltd.",
        alternateName: "Deesheng Food",
        url: "https://deesheng.food/",
        email: "info@deesheng.food",
        telephone: "+86-156-2108-9573",
        contactPoint: { "@id": "https://deesheng.food/contact/#export-sales" },
      },
      {
        "@type": "Certification",
        name: "SHC HALAL Certification - Qingdao Deesheng Hengxin Food Co., Ltd.",
        issuedBy: { "@type": "Organization", name: "Shandong Halal Certification Service (SHC)" },
        url: "https://deesheng.food/halal-korean-sauce-manufacturer/",
        about: { "@id": "https://deesheng.food/#organization" },
      },
      {
        "@type": "ItemList",
        name: "Selected Deesheng Korean sauces available for HALAL scope review",
        numberOfItems: selectedProducts.length,
        itemListElement: selectedProducts.map((name, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <main>
      <JsonLd data={structuredData} />
      <section className="halal-landing-hero shell">
        <div>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><b>HALAL Korean sauces</b>
          </nav>
          <p className="eyebrow">Qingdao, China · Wholesale & private label</p>
          <h1>Halal Korean sauce manufacturer in China</h1>
          <p>
            Sourcing gochujang or fried chicken sauce for your brand? Choose a pack and
            tell us your destination. Ask us to check the exact recipe and factory against
            the current SHC halal documents before you approve the label.
          </p>
          <ExportContact product="Halal Korean sauces and gochujang" />
          <nav className="category-sourcing-links" aria-label="Compare sauce packs and request a quote">
            <Link href="/contact/?product=halal-sauces">Request a sauce quote</Link>
            <Link href="/product/gochujang/">Gochujang · 500 g × 20 or 14 kg</Link>
            <Link href="/product/soy-garlic-fried-chicken-sauce/">Soy garlic fried chicken sauce · 1 kg × 10 or 12</Link>
            <Link href="/contact/?product=halal-documents">Request halal documents</Link>
          </nav>
        </div>
        <aside className="halal-certificate-card">
          <span>Certification for importers</span>
          <strong>HALAL</strong>
          <dl>
            <div><dt>Issuer</dt><dd>SHC</dd></div>
            <div><dt>Product scope</dt><dd>Check each formula</dd></div>
            <div><dt>Document access</dt><dd>Qualified B2B buyers</dd></div>
            <div><dt>Verification</dt><dd>Company & project review</dd></div>
          </dl>
          <Link className="text-link" href="/contact/?product=halal-documents">
            Request current documents <span aria-hidden="true">→</span>
          </Link>
          <small>We share relevant signed documents after verifying your company and project.</small>
        </aside>
      </section>

      <section className="halal-answer-band">
        <div className="shell">
          <span>What the certificate covers</span>
          <p>
            Shandong Halal Certification Service (SHC) lists selected Korean sauces from
            Qingdao Deesheng Hengxin Food Co., Ltd. in its certificate annex. Check the
            named product, factory and recipe, then confirm label requirements with
            your importer for the destination market.
          </p>
        </div>
      </section>

      <section className="section shell halal-scope-section">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Selected sauce scope</p>
            <h2>Korean sauces available for HALAL scope review.</h2>
          </div>
          <p>
            Use these categories to shortlist sauces. Share the specific flavor, pack
            and any recipe changes so we can check the relevant certificate entry.
          </p>
        </div>
        <div className="halal-scope-grid">
          {sauceGroups.map((group, groupIndex) => (
            <article key={group.title}>
              <header><span>{String(groupIndex + 1).padStart(2, "0")}</span><h3>{group.title}</h3></header>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <nav className="category-sourcing-links" aria-label="Review individual sauce specifications">
          <Link href="/product/bibimbap-sauce/">Bibimbap sauce packs</Link>
          <Link href="/product/tteokbokki-sauce/">Tteokbokki sauce packs</Link>
          <Link href="/resources/halal-korean-sauce-manufacturer/">How to check a halal supplier</Link>
        </nav>
        <div className="halal-scope-actions">
          <Link className="button button-primary" href="/products/korean-sauces/">Browse the full sauce catalogue</Link>
          <Link className="button button-ghost" href="/contact/?product=halal-documents">Request current HALAL documents</Link>
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell factory-proof-grid">
          <div className="factory-proof-image">
            <img src="/media/deesheng-factory-facilities.jpg" alt="Deesheng Food processing and production lines in Qingdao" width="636" height="480" />
          </div>
          <div>
            <p className="eyebrow">Factory and export contact</p>
            <h2>Check your sauce with the export team.</h2>
            <p>
              Deesheng Food is the export-facing contact for Qingdao Deesheng Hengxin
              Food Co., Ltd. Share your market, product, pack size and expected order
              quantity so the team can confirm the correct product, documentation
              and commercial route.
            </p>
            <div className="contact-inline-card">
              <span>Kevin Wang · Deesheng Food export sales</span>
              <a href="https://wa.me/8615621089573" target="_blank" rel="noreferrer">WhatsApp / Tel: +86 156 2108 9573</a>
              <a href="mailto:info@deesheng.food">info@deesheng.food</a>
              <small>Qingdao, Shandong, China</small>
              <small lang="zh-Hans">寻找有清真认证的韩式辣椒酱工厂？请联系青岛德盛恒信食品的 Kevin Wang，提供目的国、配方和包装，核对现行证书及附件是否覆盖所选产品和生产地址。</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell halal-faq-section">
        <div>
          <p className="eyebrow">Buyer FAQ</p>
          <h2>Questions importers usually ask.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      <section className="section shell">
        <div className="cta-panel">
          <div><p className="eyebrow eyebrow-light">HALAL sauce inquiry</p><h2>Send the product, market, pack and quantity.</h2></div>
          <div><p>Include your recipe and label requirements so we can review the applicable documents, sample options and minimum order for each pack.</p><Link className="button button-light" href="/contact/?product=halal-sauces">Request a sauce quote ↗</Link></div>
        </div>
      </section>
    </main>
  );
}
