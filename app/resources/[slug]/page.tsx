import type { Metadata } from "next";
import Link from "next/link";
import { ExportContact } from "../../components/ExportContact";
import { BuyerFaqLink } from "../../components/BuyerFaqLink";
import { notFound } from "next/navigation";
import { JsonLd } from "../../components/JsonLd";
import { buyerGuides, getGuide, type BuyerGuide } from "../../data/guides";

type Props = { params: Promise<{ slug: string }> };

type GuideInquiry = {
  href: string;
  label: string;
  brief: string;
  product: string;
  alternatives?: { label: string; href: string }[];
};

// Keep broad requests open when a guide compares several products. A specific
// recipe or grade is passed to the form only when the buyer chooses that link.
const inquiries: Partial<Record<string, GuideInquiry>> = {
  "korean-sauce-oem-guide": {
    href: "/contact/?product=oem",
    label: "Request an OEM quote",
    product: "Private label Korean sauce manufacturing",
    brief: "List each sauce, the flavor changes you need, pack size, cartons per item, label language and destination.",
  },
  "private-label-gochujang-supplier": {
    href: "/contact/?product=gochujang",
    label: "Ask about gochujang",
    product: "Private label gochujang",
    alternatives: [{ label: "Ask for extra-hot gochujang", href: "/contact/?product=extra-hot-gochujang" }],
    brief: "Specify the heat profile, 500 g tubs or 14 kg cartons, estimated cartons per item, destination and private-label requirements.",
  },
  "halal-korean-sauce-manufacturer": {
    href: "/contact/?product=halal-documents",
    label: "Request halal documents",
    product: "Halal documentation for Korean sauces",
    alternatives: [{ label: "Review the sauce list", href: "/halal-korean-sauce-manufacturer/" }],
    brief: "Include your company, destination, sauce name, recipe changes, pack, estimated cartons and the documents your importer needs.",
  },
  "import-korean-sauces-from-china": {
    href: "/contact/?product=korean-sauces",
    label: "Request a wholesale quote",
    product: "Wholesale Korean-style sauces from China",
    brief: "Send each product, pack, estimated cartons and destination port or address. Include your preferred trade term if known.",
  },
  "korean-fried-chicken-sauce-system": {
    href: "/contact/",
    label: "Discuss a chicken menu",
    product: "Korean fried chicken sauces and coating mix",
    alternatives: [
      { label: "Quote soy garlic", href: "/contact/?product=soy-garlic-fried-chicken-sauce" },
      { label: "Quote sweet & spicy", href: "/contact/?product=sweet-spicy-fried-chicken-sauce" },
    ],
    brief: "Tell us your chicken cut, frying method, preferred flavor, pouches per carton, expected volume and destination. List any coating or marinade separately.",
  },
  "korean-chili-powder-sourcing": {
    href: "/contact/?product=chili-seasonings",
    label: "Ask about chili powder",
    product: "Korean chili powder for kimchi and sauces",
    alternatives: [
      { label: "Quote coarse powder", href: "/contact/?product=coarse-korean-chili-powder" },
      { label: "Quote fine powder", href: "/contact/?product=fine-korean-chili-powder" },
    ],
    brief: "Share the application, grind or mesh, seed preference, heat and color targets, pack, expected quantity and destination.",
  },
};

export function generateStaticParams() {
  return buyerGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return { title: guide.title, description: guide.description, alternates: { canonical: `/resources/${guide.slug}/` }, openGraph: { type: "article", title: guide.title, description: guide.description, url: `https://deesheng.food/resources/${guide.slug}/`, modifiedTime: guide.updated }, twitter: { card: "summary" } };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const inquiry = inquiries[slug];
  const inquiryHref = inquiry?.href ?? "/contact/";
  const inquiryLabel = inquiry?.label ?? "Discuss a project";
  const related = guide.relatedGuideSlugs.map(getGuide).filter((item): item is BuyerGuide => Boolean(item));
  const data = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: guide.title, description: guide.description, datePublished: guide.published, dateModified: guide.updated, author: { "@type": "Organization", name: "Deesheng Food Export Team", url: "https://deesheng.food/about/" }, publisher: { "@type": "Organization", name: "Qingdao Deesheng Hengxin Food Co., Ltd.", url: "https://deesheng.food/" }, mainEntityOfPage: `https://deesheng.food/resources/${guide.slug}/`, audience: { "@type": "BusinessAudience", audienceType: guide.audience } },
    { "@type": "FAQPage", mainEntity: guide.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ] };
  return (
    <main>
      <JsonLd data={data} />
      <article className="guide-article shell">
        <header className="guide-header"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/resources/">Buyer Resources</Link><span>/</span><b>{guide.category}</b></nav><p className="eyebrow">{guide.category} · {guide.readTime} read</p><h1>{guide.title}</h1><p>{guide.description}</p><div className="guide-byline"><span>By Deesheng Food Export Team</span><span>Updated {new Date(`${guide.updated}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</span></div>
          <nav className="category-sourcing-links justify-center max-sm:justify-start" aria-label="Request a quote or product information">
            <Link href={inquiryHref}>{inquiryLabel}</Link>
            {inquiry?.alternatives?.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        </header>
        <div className="guide-layout"><aside><p>In this guide</p><nav>{guide.sections.map((section, index) => <a key={section.heading} href={`#section-${index + 1}`}><span>0{index + 1}</span>{section.heading}</a>)}<a href="#buyer-faq"><span>Q</span>Buyer FAQ</a></nav><Link className="button button-primary" href={inquiryHref}>{inquiryLabel}</Link></aside><div className="guide-content"><div className="answer-box"><span>Direct answer</span><h2>{guide.question}</h2><p>{guide.directAnswer}</p><nav className="category-sourcing-links" aria-label="Related products and specifications">{guide.productLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav></div>{guide.sections.map((section, index) => <section id={`section-${index + 1}`} key={section.heading}><span className="section-number">0{index + 1}</span><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}<section id="buyer-faq" className="guide-faq"><span className="section-number">Q</span><h2>Buyer FAQ</h2>{guide.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</section></div></div>
      </article>
      <section className="section section-tint"><div className="shell"><div className="section-heading compact-heading"><p className="eyebrow">Continue researching</p><h2>Related buyer guides</h2></div><div className="related-grid">{related.map((item) => <Link href={`/resources/${item.slug}/`} key={item.slug}><span>{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><b>Read guide →</b></Link>)}</div></div></section>
      <section className="section shell"><div className="cta-panel"><div><p className="eyebrow eyebrow-light">Wholesale inquiries</p><h2>What should I send for a quote?</h2></div>
        <div>
          <p>{inquiry?.brief ?? "Send the product, pack, estimated quantity and destination."}</p>
          <Link className="button button-light" href={inquiryHref}>{inquiryLabel} ↗</Link>
        </div></div>
        <ExportContact product={inquiry?.product ?? guide.title} />
      </section>
      <BuyerFaqLink />
    </main>
  );
}
