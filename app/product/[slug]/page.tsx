import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import selectionNotes from "../../data/selection-notes.json";
import { ExportContact } from "../../components/ExportContact";
import { JsonLd } from "../../components/JsonLd";
import { BuyerFaqLink } from "../../components/BuyerFaqLink";
import { faqTopicForCategory } from "../../data/buyer-faqs";
import { quoteLink } from "../../lib/quote-selection";
import { getProduct, productDetails } from "../../data/catalog";

type Props = { params: Promise<{ slug: string }> };

const productBuyingGuides: Record<string, {
  buyerFit: string[];
  customization: string[];
  brief: string[];
}> = {
  "fried-chicken-coating-mix": {
    buyerFit: ["Fried-chicken chains", "Foodservice importers and wholesalers", "Central kitchens", "Private-label dry-mix brands"],
    customization: ["1 kg pouch × 10 carton specification", "Coating texture for the intended chicken format", "Matching marinade and finishing sauce", "Ingredient, allergen and certification documents"],
    brief: ["Chicken cut and current preparation method", "Target coating texture and serving method", "Expected cartons or monthly usage", "Destination, sales channel and label requirements"],
  },
  gochujang: {
    buyerFit: ["Supermarket and Asian-grocery distributors", "Korean restaurant and foodservice suppliers", "Private-label sauce brands", "Meal-kit and prepared-food manufacturers"],
    customization: ["Heat and sweetness balance", "Retail tub or 14 kg foodservice format", "Private-label artwork and export label", "Current HALAL documents for the selected formula"],
    brief: ["Target market and sales channel", "Required heat profile", "500 g retail or 14 kg foodservice pack", "Estimated cartons per item"],
  },
  "coarse-korean-chili-powder": {
    buyerFit: ["Kimchi and food manufacturers", "Ingredient importers and distributors", "Foodservice suppliers", "Private-label spice brands"],
    customization: ["Coarse cut or target mesh", "Seed content, color and heat", "Retail bottle or 1 kg pouch", "Current specification for the selected grade"],
    brief: ["Kimchi, foodservice or retail use", "Target cut, color and heat", "Seed preference and pack", "Estimated quantity and destination"],
  },
  "fine-korean-chili-powder": {
    buyerFit: ["Sauce and seasoning manufacturers", "Ingredient importers and distributors", "Foodservice suppliers", "Private-label spice brands"],
    customization: ["Fine grind for the intended process", "Target color and heat", "Retail bottle or 1 kg pouch", "Current specification for the selected grade"],
    brief: ["Sauce, marinade or dry-seasoning use", "Target fineness, color and heat", "Preferred pack", "Estimated quantity and destination"],
  },
  "bibimbap-sauce": {
    buyerFit: ["Retail sauce importers", "Restaurant and central-kitchen suppliers", "Rice-bowl and meal-kit brands", "Private-label Korean food ranges"],
    customization: ["Spicy or non-spicy profile", "Sweetness, heat and viscosity", "Retail bottle or 1 kg foodservice pouch", "Label and carton artwork"],
    brief: ["Spicy or non-spicy version", "Retail, foodservice or meal-kit channel", "Preferred bottle or pouch size", "Target quantity and destination"],
  },
  "classic-buldak-sauce": {
    buyerFit: ["Noodle and convenience-food brands", "Korean fried-chicken operators", "Retail sauce distributors", "Private-label spicy-sauce programs"],
    customization: ["Heat level and flavor balance", "Noodle, chicken or dipping application", "Retail bottle or foodservice pouch", "Private-label packaging"],
    brief: ["Target heat level", "Primary menu or retail application", "Required pack size", "Estimated order quantity"],
  },
  "tteokbokki-sauce": {
    buyerFit: ["Korean street-food distributors", "Ready-to-cook and meal-kit brands", "Restaurant suppliers", "Asian-grocery private labels"],
    customization: ["Classic sauce flavor profile", "Heat, sweetness and sauce body", "Retail or foodservice packing", "Private-label artwork"],
    brief: ["Classic formula and target flavor", "Rice-cake recipe or standalone sauce", "Target pack size", "Market, quantity and channel"],
  },
  "sweet-spicy-fried-chicken-sauce": {
    buyerFit: ["Fried-chicken chains", "Restaurant and foodservice distributors", "Central kitchens", "Retail Korean-sauce brands"],
    customization: ["Heat and sweetness balance", "Glaze viscosity and coating performance", "Retail bottle or 1 kg pouch", "Matching marinade and coating mix"],
    brief: ["Chicken format and serving method", "Target flavor profile", "Outlet count or expected volume", "Pack size and destination"],
  },
  "soy-garlic-fried-chicken-sauce": {
    buyerFit: ["Fried-chicken restaurants", "Foodservice wholesalers", "Central kitchens", "Retail and private-label sauce brands"],
    customization: ["Soy, garlic and sweetness balance", "Glaze viscosity", "Retail bottle or 1 kg foodservice pouch", "Complete fried-chicken sauce system"],
    brief: ["Restaurant or retail use", "Target soy-garlic profile", "Required pack size", "Estimated cartons and destination"],
  },
  "korean-cabbage-kimchi": {
    buyerFit: ["Refrigerated-food importers", "Asian supermarkets", "Restaurant and foodservice distributors", "Korean side-dish suppliers"],
    customization: ["Whole, mat cut or mini mat diced cabbage", "Listed 5 kg, 10 kg and 5 kg × 2 formats", "Selected product's sample and specification", "Export label and shipment requirements"],
    brief: ["Required cut and application", "Selected listed pack", "Destination and shipment requirements", "Estimated order quantity"],
  },
  "frozen-spinach": {
    buyerFit: ["Frozen-food importers", "Bibimbap and prepared-meal producers", "Central kitchens", "Foodservice distributors"],
    customization: ["Cut and preparation format", "Retail or foodservice packing", "Bibimbap product mix", "Carton and export specification"],
    brief: ["Required cut or preparation", "Standalone item or mixed container", "Pack size", "Destination and estimated volume"],
  },
};

const defaultBuyingGuide = (product: { categorySlug: string; applications: string[] }) => ({
  buyerFit: product.categorySlug === "frozen-vegetables"
    ? ["Frozen-food importers", "Foodservice distributors", "Central kitchens", "Food manufacturers"]
    : ["Food importers and distributors", "Foodservice suppliers", "Restaurant operators", "Private-label brands"],
  customization: ["Product specification", "Standard export packing", "OEM or private-label presentation", "Carton and export label"],
  brief: ["Target market and sales channel", `Primary use: ${product.applications.slice(0, 2).join(" or ")}`, "Preferred pack size and units per carton", "Estimated quantity and destination"],
});

const curatedRelated: Record<string, string[]> = {
  "sweet-spicy-fried-chicken-sauce": ["soy-garlic-fried-chicken-sauce", "fried-chicken-coating-mix", "honey-mustard-sauce"],
  "soy-garlic-fried-chicken-sauce": ["sweet-spicy-fried-chicken-sauce", "fried-chicken-coating-mix", "honey-mustard-sauce"],
  "fried-chicken-coating-mix": ["sweet-spicy-fried-chicken-sauce", "soy-garlic-fried-chicken-sauce"],
  "coarse-korean-chili-powder": ["fine-korean-chili-powder", "korean-cabbage-kimchi", "gochujang"],
  "fine-korean-chili-powder": ["coarse-korean-chili-powder", "gochujang", "bibimbap-sauce"],
};

const sourcingResources: Record<string, { href: string; label: string }> = {
  gochujang: { href: "/resources/private-label-gochujang-supplier/", label: "Private-label gochujang buyer guide" },
  "coarse-korean-chili-powder": { href: "/resources/korean-chili-powder-sourcing/", label: "Korean chili powder sourcing checklist" },
  "fine-korean-chili-powder": { href: "/resources/korean-chili-powder-sourcing/", label: "Korean chili powder sourcing checklist" },
  "sweet-spicy-fried-chicken-sauce": { href: "/resources/korean-fried-chicken-sauce-system/", label: "Korean fried chicken sauce system guide" },
  "soy-garlic-fried-chicken-sauce": { href: "/resources/korean-fried-chicken-sauce-system/", label: "Korean fried chicken sauce system guide" },
  "fried-chicken-coating-mix": { href: "/resources/korean-fried-chicken-sauce-system/", label: "Korean fried chicken sauce system guide" },
};

export function generateStaticParams() {
  return productDetails.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const isKoreanSauce = product.categorySlug === "korean-sauces" || product.categorySlug === "gochujang-pastes";
  const isCoatingMix = product.slug === "fried-chicken-coating-mix";
  const title = product.seoTitle ?? (isCoatingMix ? "Fried Chicken Coating Mix Supplier | 1 kg Wholesale" : `${product.name} Manufacturer & Wholesale Supplier`);
  const qualification = isKoreanSauce
    ? "HALAL scope review, private label, samples and export packing"
    : "Wholesale supply, samples, export packing and private-label support";
  return {
    title: product.seoTitle || isCoatingMix ? { absolute: title } : title,
    description: product.metaDescription ?? (isCoatingMix ? "Source fried chicken coating mix in 1 kg × 10 cartons. 12-month shelf life, OEM options and sauce-pairing support for B2B foodservice buyers." : `${product.summary} ${qualification} from Qingdao, China. MOQ confirmed for the selected product and pack.`),
    alternates: { canonical: `/product/${product.slug}/` },
    openGraph: {
      title: product.seoTitle || isCoatingMix ? title : `${product.name} | Deesheng Food`,
      description: product.metaDescription ?? product.summary,
      url: `https://deesheng.food/product/${product.slug}/`,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: product.seoTitle || isCoatingMix ? title : product.name, description: product.metaDescription ?? product.summary, images: [product.image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const comparison = (selectionNotes as Record<string, string[]>)[product.slug];
  const relatedSlugs = product.relatedProductSlugs ?? curatedRelated[slug];
  const related = (relatedSlugs
    ? relatedSlugs.flatMap((relatedSlug) => {
      const item = getProduct(relatedSlug);
      return item && item.slug !== slug ? [item] : [];
    })
    : productDetails.filter((item) => item.categorySlug === product.categorySlug && item.slug !== slug)).slice(0, 3);
  const resources = product.resourceLinks ?? (sourcingResources[slug] ? [sourcingResources[slug]] : []);
  const pageUrl = `https://deesheng.food/product/${product.slug}/`;
  const imageUrl = `https://deesheng.food${product.image}`;
  const organizationId = "https://deesheng.food/#organization";
  const buyingGuide = productBuyingGuides[product.slug] ?? defaultBuyingGuide(product);
  const hasPackVariants = product.packSpecifications?.some((spec) => Boolean(spec.variant)) ?? false;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Qingdao Deesheng Hengxin Food Co., Ltd.",
        alternateName: "Deesheng Food",
        url: "https://deesheng.food/",
        brand: { "@type": "Brand", name: "Deesheng Food" },
        hasCertification: {
          "@type": "Certification",
          name: "SHC HALAL Certification - product scope confirmation required",
          issuedBy: { "@type": "Organization", name: "Shandong Halal Certification Service (SHC)" },
          url: "https://deesheng.food/halal-korean-sauce-manufacturer/",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${product.name} Manufacturer & OEM Supplier`,
        description: product.summary,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
          caption: product.imageAlt,
        },
        publisher: { "@id": organizationId },
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Food importers, distributors, foodservice operators and private-label brands",
        },
        about: [
          { "@type": "Thing", name: product.name, description: product.summary },
          { "@type": "Thing", name: product.categoryName },
          { "@type": "Thing", name: "Food OEM and private-label manufacturing" },
        ],
        mainEntity: { "@id": `${pageUrl}#service` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `${product.name} B2B supply and OEM service`,
        description: `${product.summary} Export packing, samples, wholesale supply and private-label support are confirmed for each B2B project.`,
        serviceType: ["B2B food supply", "Food OEM manufacturing", "Private-label manufacturing", "Export support"],
        category: product.categoryName,
        provider: { "@id": organizationId },
        areaServed: "Worldwide",
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Food importers, distributors, foodservice operators and private-label brands",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: product.buyerQuestions.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://deesheng.food/" },
          { "@type": "ListItem", position: 2, name: "Products", item: "https://deesheng.food/products/" },
          { "@type": "ListItem", position: 3, name: product.categoryName, item: `https://deesheng.food/products/${product.categorySlug}/` },
          { "@type": "ListItem", position: 4, name: product.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main>
      <JsonLd data={structuredData} />
      <section className="product-detail-hero shell">
        <div className="product-detail-image"><img src={product.image} alt={product.imageAlt} width="900" height="650" /></div>
        <div className="product-detail-copy">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={`/products/${product.categorySlug}/`}>{product.categoryName}</Link><span>/</span><b>{product.name}</b></nav>
          <p className="eyebrow">Manufacturer · OEM · wholesale</p>
          <h1>{product.name}</h1>
          <h2>{product.headline}</h2>
          <ExportContact product={product.name} />
          {(product.slug === "gochujang" || product.slug === "extra-hot-gochujang") && (
            <p>
              The <Link className="text-link" href="/halal-korean-sauce-manufacturer/">SHC halal certificate annex</Link> lists gochujang.
              Ask Kevin Wang to check your exact recipe, pack, factory and destination before ordering.
            </p>
          )}
          <p>{product.buyerAnswer ?? product.summary}</p>
          <div className="button-row"><Link className="button button-primary" href={`/contact/?product=${product.slug}#quote-request`}>Request price & samples</Link><Link className="button button-ghost" href={`/products/${product.categorySlug}/`}>View full range</Link><a className="button button-ghost" href="#select-pack">Choose a pack ↓</a></div>
        </div>
      </section>

      <section className="spec-band"><div className="shell spec-grid"><div><span>Shelf life</span><strong>{product.shelfLife}</strong></div><div><span>Storage</span><strong>{product.storage}</strong></div><div><span>OEM MOQ</span><strong>Confirm by SKU &amp; pack</strong></div><div><span>Buyer type</span><strong>B2B export</strong></div></div></section>

      <section className="section shell product-info-grid">
        <div><p className="eyebrow">Applications</p><h2>{comparison?.[0] || "How will you use this product?"}</h2><p>{comparison?.[1] || product.summary}</p><ul className="application-list">{product.applications.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul></div>
        <div className="packing-panel" id="select-pack">
          <p className="eyebrow">Standard export packing</p>
          <h2>Available formats</h2>
          <ul>{product.packing.map((pack) => (
            <li key={pack}>
              <span>{pack}</span>
              <Link className="pack-quote" prefetch={false} rel="nofollow" href={quoteLink(product.slug, pack)}
                aria-label={`Get quote for ${product.name}, ${pack}`}>Get quote ↗</Link>
            </li>
          ))}</ul>
          <p>{product.packingNote ?? "Carton dimensions, net and gross weight are confirmed with the selected pack and final order."}</p>
        </div>
      </section>

      {product.packSpecifications && <section className="section shell pack-spec-section" aria-labelledby="pack-spec-heading">
        <div className="section-heading compact-heading"><p className="eyebrow">Pack-by-pack specifications</p><h2 id="pack-spec-heading">Compare the exact carton configuration</h2><p>Match the shelf life and shipping data to the pack you select. Confirm the final label and order specification before shipment.</p></div>
        <div className="pack-spec-scroll" role="region" aria-label="Packaging specifications; scroll horizontally for all columns" tabIndex={0}>
          <table className="pack-spec-table">
            <caption>{product.name} — weights per carton; dimensions in millimetres (L × W × H)</caption>
            <thead><tr>{hasPackVariants && <th scope="col">Variant</th>}<th scope="col">Pack per carton</th><th scope="col">Shelf life</th><th scope="col">Storage</th><th scope="col">Net weight</th><th scope="col">Gross weight</th><th scope="col">Carton dimensions</th></tr></thead>
            <tbody>{product.packSpecifications.map((spec) => <tr key={hasPackVariants ? `${spec.variant ?? ""}:${spec.pack}` : spec.pack}>{hasPackVariants ? <><th scope="row">{spec.variant ?? "Confirm variant"}</th><td>{spec.pack}</td></> : <th scope="row">{spec.pack}</th>}<td>{spec.shelfLife}</td><td>{spec.storage}</td><td>{spec.netWeightKg !== undefined ? `${spec.netWeightKg} kg` : "Carton logistics available on request"}</td><td>{spec.grossWeightKg !== undefined ? `${spec.grossWeightKg} kg` : "Carton logistics available on request"}</td><td>{spec.dimensionsMm ? `${spec.dimensionsMm} mm` : "Carton logistics available on request"}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="pack-spec-note">{product.packingNote}</p>
        {product.slug === "gochujang" && (
          <aside aria-labelledby="bulk-gochujang-halal">
            <h3 id="bulk-gochujang-halal">Halal documentation for 14 kg foodservice gochujang</h3>
            <p>
              The certificate annex issued by Shandong Halal Certification Service (SHC) lists gochujang
              (red pepper paste) from Qingdao Deesheng Hengxin Food Co., Ltd. at its Pingdu factory.
              On 20 November 2026, <a href="https://s.ehalal.cn/query.html">SHC’s register</a> showed the factory certificate
              as valid with an expiry date of 19 October 2027.
              For a 14 kg foodservice order, <Link href="/quality-certifications/">request the current halal documents and product specification</Link>.
              Include your destination market and specify the standard recipe or your proposed private-label formula.
            </p>
          </aside>
        )}
      </section>}

      <section className="section section-tint">
        <div className="shell buying-guide-heading">
          <div><p className="eyebrow">B2B buying guide</p><h2>Is this product right for your project?</h2></div>
          <p>{product.buyerAnswer ? product.summary : `${product.name} is available for qualified importers, distributors, foodservice buyers and private-label projects. The fastest route to a useful sample and quotation is to confirm the application, pack, quantity and destination.`}</p>
        </div>
        <div className="shell buying-guide-grid">
          <article><span>01</span><h3>Best-fit buyers</h3><ul>{buyingGuide.buyerFit.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><span>02</span><h3>What can be confirmed</h3><ul>{buyingGuide.customization.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><span>03</span><h3>Send this buyer brief</h3><ul>{buyingGuide.brief.map((item) => <li key={item}>{item}</li>)}</ul></article>
        </div>
      </section>

      <section className="section"><div className="shell faq-layout"><div><p className="eyebrow">Sourcing facts</p><h2>Answers for buyers</h2><p>These are the commercial basics most B2B buyers need before requesting a sample or quotation.</p>{resources.length > 0 && <ul className="product-resource-links">{resources.map((resource) => <li key={resource.href}><Link className="text-link" href={resource.href}>{resource.label} →</Link></li>)}</ul>}</div><div className="faq-list">{product.buyerQuestions.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>

      {related.length > 0 && <section className="section shell"><div className="section-heading compact-heading"><p className="eyebrow">Related products</p><h2>Build a stronger product mix</h2></div><div className="related-grid">{related.map((item) => <Link href={`/product/${item.slug}/`} key={item.slug}><span>{item.categoryName}</span><h3>{item.name}</h3><p>{item.summary}</p><b>View product →</b></Link>)}</div></section>}

      <section className="section shell"><div className="cta-panel"><div><p className="eyebrow eyebrow-light">Qualified B2B inquiry</p><h2>Share your market, pack and target quantity.</h2></div><div><p>We will confirm the best-fit format, sample route and quotation for your project.</p><Link className="button button-light" href={`/contact/?product=${product.slug}`}>Ask about {product.name} ↗</Link></div></div></section>
      <BuyerFaqLink topic={faqTopicForCategory[product.categorySlug] ?? "ordering"} />
    </main>
  );
}
