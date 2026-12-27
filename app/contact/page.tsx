import type { Metadata } from "next";
import { BuyerFaqLink } from "../components/BuyerFaqLink";
import { ContactLinks } from "../components/ContactLinks";
import { JsonLd } from "../components/JsonLd";
import { officialSocialProfileUrls, SocialLinks } from "../components/SocialLinks";
import { QuoteForm } from "./QuoteForm";
import { allCatalogItems, catalogCategories, getCatalogItemId, productDetails } from "../data/catalog";
import type { QuoteItem } from "../lib/quote-selection";

const quoteItems: QuoteItem[] = [
  ...productDetails.map(({ slug, name, packing }) => ({ code: slug, label: name, packs: packing })),
  ...catalogCategories.map(({ slug, name }) => ({ code: slug, label: name, packs: [] })),
  ...allCatalogItems.map(item => ({
    code: getCatalogItemId(item.categorySlug, item),
    label: item.name,
    packs: item.packing.split(/;\s*|\s+\/\s+/).filter(pack => /[0-9]/.test(pack)),
  })),
];

export const metadata: Metadata = {
  title: "Contact Kevin Wang | B2B Quotes & Samples",
  description: "Contact Kevin Wang at Deesheng Food for Korean sauces, gochujang and kimchi. WhatsApp +86 156 2108 9573 or email info@deesheng.food for export quotes and samples.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Deesheng Food Export Sales",
    mainEntity: {
      "@type": "Organization",
      name: "Qingdao Deesheng Hengxin Food Co., Ltd.",
      email: "info@deesheng.food",
      telephone: "+86-156-2108-9573",
      sameAs: officialSocialProfileUrls,
      contactPoint: {
        "@type": "ContactPoint",
        "@id": "https://deesheng.food/contact/#export-sales",
        url: "https://wa.me/8615621089573",
        name: "Kevin Wang",
        contactType: "sales",
        telephone: "+86-156-2108-9573",
        email: "info@deesheng.food",
        availableLanguage: ["English", "Chinese"],
      },
    },
  };
  return (
    <main>
      <JsonLd data={data} />
      <section className="contact-hero shell">
        <div><p className="eyebrow">B2B export inquiry</p><h1>Request a Deesheng Food export quote</h1><p>Product, pack, quantity, market and channel are the fastest route to a useful answer.</p></div>
        <div className="contact-direct" id="export-sales">
          <span>Kevin Wang · Direct export sales</span>
          <ContactLinks variant="contact" />
          <div className="contact-social-block">
            <small>Official social media</small>
            <SocialLinks variant="contact" />
          </div>
          <p>Qingdao Deesheng Hengxin Food Co., Ltd.<br /><a href="https://deesheng.food/">deesheng.food</a><br />Qingdao, Shandong, China</p>
        </div>
      </section>
      <section className="section section-tint"><div className="shell quote-layout"><div><p className="eyebrow">Request price or samples</p><h2>Build a complete inquiry</h2><p>Choose WhatsApp or email. Review the draft and press Send in your app to reach Kevin. You can also use the direct links above without filling out the form.</p><ul><li><span>1</span>Company and market</li><li><span>2</span>Product and pack</li><li><span>3</span>Estimated quantity</li><li><span>4</span>OEM or sample requirement</li></ul></div><QuoteForm options={quoteItems} /></div></section>
      <section className="section shell contact-expect"><div><p className="eyebrow">What happens next</p><h2>What we check before quoting</h2></div><ol><li><span>01</span><h3>We qualify the request</h3><p>We check whether the buyer, product, quantity and target market fit our export range.</p></li><li><span>02</span><h3>We narrow the products</h3><p>We confirm the most relevant product variants and packing before quoting or sampling.</p></li><li><span>03</span><h3>We agree the next step</h3><p>Depending on the project, this may be specifications, certificates, samples, quotation or OEM development.</p></li></ol></section>
      <BuyerFaqLink />
    </main>
  );
}
