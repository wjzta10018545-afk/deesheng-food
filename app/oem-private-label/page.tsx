import type { Metadata } from "next";
import Link from "next/link";
import { BuyerFaqLink } from "../components/BuyerFaqLink";
import { ExportContact } from "../components/ExportContact";
import { JsonLd } from "../components/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "Private Label Korean Sauce Manufacturer | Deesheng Food" },
  description: "Build a private-label Korean sauce range: product-specific order quantities, retail or foodservice packs, sample approval and export support from Qingdao, China.",
  keywords: [
    "Korean sauce OEM manufacturer China",
    "private label Korean sauce manufacturer",
    "custom Korean sauce factory",
    "bulk Korean sauce supplier",
    "foodservice Korean sauce OEM",
  ],
  alternates: { canonical: "/oem-private-label/" },
  openGraph: {
    type: "website",
    title: "Private Label Korean Sauce Manufacturer | Deesheng Food",
    description: "OEM and private-label Korean sauce development for importers, distributors, foodservice groups and brands.",
    url: "https://deesheng.food/oem-private-label/",
    images: [{ url: "/media/fried-chicken-sauces.webp", alt: "Deesheng Food Korean sauce OEM range" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Label Korean Sauce Manufacturer | Deesheng Food",
    description: "Compare formulas, packs and the sample-to-shipment process for your Korean sauce brand.",
    images: ["/media/fried-chicken-sauces.webp"],
  },
};

const steps = [
  ["01", "Buyer brief", "Tell us the product, market, sales channel, desired pack and estimated order quantity."],
  ["02", "Product route", "Choose an existing export formula for speed or define the reference taste and required adjustment."],
  ["03", "Samples", "Evaluate samples and return structured feedback on heat, sweetness, texture, color and application."],
  ["04", "Label & packing", "Confirm artwork, language, nutrition panel, carton marks and market-specific label requirements."],
  ["05", "Commercial approval", "Confirm product specification, price, shipment terms, quantity, payment terms and lead time."],
  ["06", "Production & export", "Production begins after final confirmation, with quality documents prepared for shipment."],
];

const faq = [
  {
    question: "Can Deesheng export white label Korean sauces under our brand?",
    answer: "Deesheng manufactures Korean-style sauces in Qingdao, China. For a white label order, choose an existing recipe and pack, then send the destination, label language and expected cartons per flavor. Ask for a quote that separates sauce, packaging and artwork costs. If you need a recipe change, request a separate sample and production estimate.",
  },
  {
    question: "Can a restaurant chain order sauces in custom packaging?",
    answer: "Start with how each outlet serves the sauce. For soy garlic fried chicken sauce, compare 40 g portion packs for takeaway with 1 kg pouches for the kitchen. For a custom pack, send the fill weight, servings per day, outlet count and artwork requirements. Confirm feasibility, the minimum run per flavor and any printing costs before approving the pack.",
  },
  { question: "What is the standard OEM minimum order quantity?", answer: "Some standard-pack sauce OEM projects use 200 cartons per item as a quotation starting point. The applicable MOQ depends on the product, formula and pack; kimchi, bulk packs and frozen products have separate conditions. Confirm the SKU scope in your quotation. Trials are assessed separately." },
  { question: "Is private label priced differently from the factory brand?", answer: "The product price is normally assessed on the same commercial basis. Final cost depends on formula, pack, label, packaging materials, quantity and any new tooling or design requirements." },
  { question: "Can Deesheng help create a formula from a reference product?", answer: "Yes. A reference brand, target ingredient direction or detailed flavor brief can be used to start development. The more precise the benchmark, the faster sample rounds can be evaluated." },
  { question: "How long does production take?", answer: "For selected confirmed standard sauce formulas and packs, about 14 days after label approval and payment confirmation may be used as a planning estimate. Confirm the actual schedule in your order. Custom formulas, packaging, kimchi and frozen products require separate scheduling." },
  { question: "Can several products be mixed in one container?", answer: "Yes. Mixed-product container planning can be discussed, subject to the MOQ, carton dimensions, weight, storage temperature and production availability of each item." },
];

export default function OemPage() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Korean Food OEM and Private Label Manufacturing", provider: { "@type": "Organization", name: "Qingdao Deesheng Hengxin Food Co., Ltd." }, areaServed: "Worldwide", serviceType: ["Food OEM", "Private label sauce manufacturing", "Packaging customization", "Export support"] },
      { "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
    ],
  };
  return (
    <main>
      <JsonLd data={data} />
      <section className="inner-hero shell"><div><p className="eyebrow">OEM / ODM / Private label</p><h1>Private-label Korean sauces, from brief to shipment.</h1></div><div className="inner-hero-aside"><p>For food brands, importers and foodservice distributors. MOQ is confirmed by product, formula and pack. Choose your product and pack, then confirm samples, label, price and shipment terms with our export team.</p><Link className="button button-primary" href="/contact/?product=oem">Request an OEM quotation</Link></div></section>
      <section className="oem-visual-band"><div className="shell oem-visual-grid"><div><span>YOUR BRAND</span><h2>Standard formula</h2><p>Fastest route: select a proven export product, pack and label.</p></div><div><span>YOUR MARKET</span><h2>Adjusted flavor</h2><p>Refine heat, sweetness, texture or application against a clear brief.</p></div><div><span>YOUR PRODUCT</span><h2>Custom development</h2><p>Build from a reference product or more detailed formulation requirement.</p></div></div></section>
      <section className="section shell category-sourcing">
        <div className="section-heading compact-heading"><p className="eyebrow">Choose your starting product</p><h2>Match the range to how your customers buy.</h2><p>Start with a product and standard pack before asking for a custom formula or packaging format.</p></div>
        <div className="category-sourcing-grid">
          <article><span>RETAIL & DISTRIBUTION</span><h3>Gochujang and Korean sauces</h3><p>Compare 500 g gochujang tubs, sauce bottles and the exact carton configuration for each item.</p><p><Link href="/product/gochujang/">Compare gochujang packs</Link></p></article>
          <article><span>RESTAURANTS & FOODSERVICE</span><h3>Fried-chicken sauce range</h3><p>Shortlist sweet-spicy or soy-garlic glaze, then discuss the matching coating mix and menu application.</p><p><Link href="/resources/korean-fried-chicken-sauce-system/">Plan a fried-chicken product range</Link></p></article>
          <article><span>MARKET REQUIREMENTS</span><h3>Confirm the selected formula</h3><p>Share required certification, label language and product specifications before approving samples or artwork.</p><p><Link href="/quality-certifications/">Review certification scope</Link></p></article>
        </div>
        <nav className="category-sourcing-links" aria-label="Korean sauce sourcing and label checks">
          <Link href="/products/korean-sauces/">Browse wholesale Korean sauces</Link>
          <Link href="/resources/korean-sauce-oem-guide/">Read the sauce OEM buyer guide</Link>
          <Link href="/halal-korean-sauce-manufacturer/">Check SHC halal scope before printing labels</Link>
        </nav>
        <ExportContact product="private-label Korean sauce development" />
      </section>
      <section className="section shell"><div className="section-heading split-heading"><div><p className="eyebrow">Development process</p><h2>Six clear steps from brief to shipment.</h2></div><p>A strong project starts with a specific channel, pack and order plan. That allows the factory to recommend the right technical and commercial route.</p></div><ol className="oem-steps">{steps.map(([number, title, text]) => <li key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section className="section section-tint"><div className="shell capability-grid"><div><p className="eyebrow">What can be customized</p><h2>Commercial flexibility without losing production discipline.</h2></div><div className="capability-cards"><article><h3>Flavor profile</h3><p>Heat, sweetness, salt, texture, color and application can be discussed for suitable volume.</p></article><article><h3>Pack format</h3><p>Retail bottles and tubs, foodservice pouches, bulk cartons and selected custom formats.</p></article><article><h3>Branding</h3><p>Private label, export label, carton mark and customized packaging artwork.</p></article><article><h3>Product mix</h3><p>Coordinate sauces, dry mixes, seasonings and related items for one market launch.</p></article></div></div></section>
      <section className="section shell"><div className="faq-layout"><div><p className="eyebrow">OEM buyer FAQ</p><h2>Commercial questions, answered.</h2><p>Precise product and quantity information allows us to give a precise answer.</p></div><div className="faq-list">{faq.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div></div></section>
      <section className="section shell"><div className="cta-panel"><div><p className="eyebrow eyebrow-light">Start with a useful brief</p><h2>Product, market, channel, pack and quantity.</h2></div><div><p>Send these five points and we can quickly judge whether a stock formula, adjusted product or new development route fits best.</p><Link className="button button-light" href="/contact/?product=oem">Send your project brief ↗</Link></div></div></section>
      <BuyerFaqLink topic="oem" />
    </main>
  );
}
