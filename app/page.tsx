import Link from "next/link";
import { JsonLd } from "./components/JsonLd";
import { FactoryHero } from "./components/FactoryHero";
import { officialSocialProfileUrls } from "./components/SocialLinks";
import { catalogCategories } from "./data/catalog";
import { certificationMarks } from "./data/certifications";

const highlights = [
  ["Qingdao", "Manufacturing in Pingdu, Shandong, China"],
  ["250+", "Products and variants across four active ranges"],
  ["4 ranges", "Sauces, kimchi, chili seasonings and frozen vegetables"],
  ["B2B OEM", "Private-label product and packaging support"],
];

// Registration, audits, local requirements and test methods are text-only buyer checks.
const certificateLogos = certificationMarks.filter(({ name }) =>
  ["BRCGS Food Safety", "HACCP", "SHC HALAL", "OU Kosher"].includes(name),
);
const buyerChecks = [
  ["BRCGS Food Safety", "Site certificate", "Check the grade, scope and expiry date."],
  ["HACCP", "Food safety controls", "Check which production processes are covered."],
  ["SHC HALAL", "Product certificate", "Match the recipe to the current annex."],
  ["OU Kosher", "Product review", "Check the exact item and label."],
  ["FDA", "U.S. facility registration", "Request the facility registration details separately."],
  ["SMETA", "Social audit", "Ask for the site, audit date and scope."],
  ["BPJPH", "Indonesia market review", "Ask your importer to check local requirements for the chosen product."],
  ["ASTA", "Industry reference", "Specify the color test method for chili powder."],
];

const categoryHighlights: Record<string, string[]> = {
  "korean-sauces": ["Fried chicken", "Gochujang & pastes", "Bibimbap"],
  kimchi: ["Cabbage kimchi", "Radish kimchi", "Specialty kimchi"],
  "chili-seasonings": ["Chili powder", "Sesame", "Dry seasonings"],
  "frozen-vegetables": ["Bibimbap vegetables", "IQF vegetables", "Mixed vegetables"],
};

const halalSauceSpotlight = [
  ["Gochujang / red pepper paste", "/product/gochujang/"],
  ["Classic & non-spicy bibimbap sauce", "/product/bibimbap-sauce/"],
  ["Soy garlic fried chicken sauce", "/product/soy-garlic-fried-chicken-sauce/"],
  ["Spicy fried chicken sauce", "/products/korean-sauces/"],
  ["Tteokbokki sauce", "/product/tteokbokki-sauce/"],
  ["Honey mustard sauce", "/product/honey-mustard-sauce/"],
  ["Doenjang & ssamjang", "/products/korean-sauces/#korean-paste"],
  ["Kimchi & Korean soup sauces", "/products/korean-sauces/"],
];

const sourcingShortcuts = [
  {
    title: "Korean sauces & pastes",
    links: [
      ["Extra-hot gochujang", "/product/extra-hot-gochujang/"],
      ["Creamy Buldak sauce wholesale", "/product/creamy-buldak-sauce/"],
      ["Korean garlic sauce", "/product/korean-garlic-sauce/"],
      ["Korean BBQ sauce", "/product/korean-bbq-sauce/"],
      ["Honey mustard sauce", "/product/honey-mustard-sauce/"],
    ],
  },
  {
    title: "Fried chicken system",
    links: [
      ["Sweet & spicy fried chicken sauce", "/product/sweet-spicy-fried-chicken-sauce/"],
      ["Soy garlic fried chicken sauce", "/product/soy-garlic-fried-chicken-sauce/"],
      ["Fried chicken coating mix", "/product/fried-chicken-coating-mix/"],
    ],
  },
  {
    title: "Seasonings & frozen",
    links: [
      ["Coarse Korean chili powder", "/product/coarse-korean-chili-powder/"],
      ["Fine Korean chili powder", "/product/fine-korean-chili-powder/"],
      ["Pure sesame oil", "/product/pure-sesame-oil/"],
      ["IQF frozen spinach", "/product/frozen-spinach/"],
    ],
  },
  {
    title: "Private-label planning",
    links: [
      ["Private-label gochujang buyer guide", "/resources/private-label-gochujang-supplier/"],
      ["Korean sauce OEM service", "/oem-private-label/"],
      ["Request price and samples", "/contact/"],
    ],
  },
];

const certificateDocumentPreviews = [
  { name: "BRCGS Grade A", image: "/media/certificate-previews/brcgs-document.webp" },
  { name: "HACCP", image: "/media/certificate-previews/haccp-document.webp" },
  { name: "SHC HALAL", image: "/media/certificate-previews/shc-halal-document.webp" },
  { name: "OU Kosher", image: "/media/certificate-previews/ou-kosher-document.webp" },
];

const partnerBrands = [
  { name: "Nongshim", image: "/media/partners/nongshim.png" },
  { name: "CJ", image: "/media/partners/cj.png" },
  { name: "Sempio", image: "/media/partners/sempio.png" },
  { name: "Ottogi", image: "/media/partners/ottogi.png" },
  { name: "CU", image: "/media/partners/cu.png" },
  { name: "Tesco", image: "/media/partners/tesco.png" },
  { name: "ALDI", image: "/media/partners/aldi.png" },
  { name: "Nestle", image: "/media/partners/nestle.png" },
  { name: "Nissin", image: "/media/partners/nissin.png" },
  { name: "Hela", image: "/media/partners/hela.png" },
  { name: "PRAN", image: "/media/partners/pran.png" },
  { name: "Farmfoods", image: "/media/partners/farmfoods.png" },
  { name: "Yoshinoya", image: "/media/partners/yoshinoya.png" },
  { name: "Indofood", image: "/media/partners/indofood.png" },
  { name: "Mayora", image: "/media/partners/mayora.png" },
  { name: "Sias", image: "/media/partners/sias.png" },
  { name: "Midangnae Global Sourcing Group", image: "/media/partners/midangnae.png" },
  { name: "Hwangbo Village", image: "/media/partners/hwangbo-village.png" },
  { name: "Myeong Ryun Jinsa Pork Ribs", image: "/media/partners/myeong-ryun-jinsa.png" },
  { name: "Haessalchan Bing Chae", image: "/media/partners/haessalchan.png" },
  { name: "Deoksugung", image: "/media/partners/deoksugung.png" },
  { name: "Korean Foodservice Brand", image: "/media/partners/korean-color-mark.png" },
  { name: "De Sang", image: "/media/partners/daesang.png" },
  { name: "Fresh Village", image: "/media/partners/fresh-village.png" },
  { name: "On Gukmin", image: "/media/partners/ongukmin.png" },
  { name: "Gaya Kimchi", image: "/media/partners/gaya-kimchi.png" },
  { name: "Farmpia", image: "/media/partners/farmpia.png" },
  { name: "Gidae Manjok", image: "/media/partners/gidae-manjok.png" },
  { name: "Cheonnyeon Banchan", image: "/media/partners/cheonnyeon-banchan.png" },
  { name: "Modeun Banchan", image: "/media/partners/modeun-banchan.png" },
  { name: "Gemüse Meyer", image: "/media/partners/gemuse-meyer.png" },
  { name: "Maimon", image: "/media/partners/maimon.png" },
  { name: "National Frozen Foods", image: "/media/partners/national-frozen-foods.png" },
  { name: "Freddy Hirsch", image: "/media/partners/freddy-hirsch.png" },
  { name: "RB", image: "/media/partners/rb.png" },
  { name: "Fararo", image: "/media/partners/fararo.png" },
  { name: "Hanguk Kitchen", image: "/media/partners/hanguk-kitchen.png" },
  { name: "Myungga", image: "/media/partners/myungga.png" },
  { name: "Otosan", image: "/media/partners/otosan.png" },
  { name: "Montabo Below Zero", image: "/media/partners/montabo.png" },
  { name: "Seco Spice", image: "/media/partners/seco-spice.png" },
  { name: "Roshen", image: "/media/partners/roshen.png" },
  { name: "PMJ Foods", image: "/media/partners/pmj-foods.png" },
  { name: "Seabrook Brothers & Sons", image: "/media/partners/seabrook.png" },
  { name: "Vestey", image: "/media/partners/vestey.png" },
];

export default function Home() {
  const organization = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://deesheng.food/#organization",
        name: "Qingdao Deesheng Hengxin Food Co., Ltd.",
        alternateName: "Deesheng Food",
        url: "https://deesheng.food/",
        logo: "https://deesheng.food/media/deesheng-ds-logo.png",
        email: "info@deesheng.food",
        telephone: "+86-156-2108-9573",
        description:
          "Deesheng Food manufactures Korean-style sauces, kimchi, chili powder and frozen vegetables in Pingdu, Qingdao, China for wholesale and private-label buyers.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Shanghetou Village, Baishahe Street Agency",
          addressLocality: "Pingdu, Qingdao",
          addressRegion: "Shandong",
          postalCode: "266700",
          addressCountry: "CN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          name: "Kevin Wang",
          contactType: "export sales",
          url: "https://deesheng.food/contact/",
          telephone: "+86-156-2108-9573",
          email: "info@deesheng.food",
          availableLanguage: ["English", "Chinese"],
          areaServed: "Worldwide",
        },
        sameAs: [
          "https://qd-deesheng.en.made-in-china.com/",
          "https://www.ife.co.uk/exhibitors/qingdao-deeshenghengxin-food-co",
          "https://certificat.ecocert.com/company/1A0B3E17-E3D9-49C2-A068-5040376A4388",
          ...officialSocialProfileUrls,
        ],
        hasCertification: [
          {
            "@type": "Certification",
            name: "BRCGS Food Safety Grade A",
            issuedBy: { "@type": "Organization", name: "BRCGS" },
            url: "https://deesheng.food/quality-certifications/",
          },
          {
            "@type": "Certification",
            name: "SHC HALAL Certification for Deesheng Food Products",
            issuedBy: {
              "@type": "Organization",
              name: "Shandong Halal Certification Service (SHC)",
            },
            url: "https://deesheng.food/halal-korean-sauce-manufacturer/",
          },
          {
            "@type": "Certification",
            name: "HACCP Food Safety Control System",
            url: "https://deesheng.food/quality-certifications/",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://deesheng.food/#website",
        url: "https://deesheng.food/",
        name: "Deesheng Food",
        publisher: { "@id": "https://deesheng.food/#organization" },
      },
      {
        "@type": "ItemList",
        "@id": "https://deesheng.food/#priority-sourcing-pages",
        name: "Priority Deesheng Food sourcing pages",
        numberOfItems: sourcingShortcuts.flatMap((group) => group.links).length,
        itemListElement: sourcingShortcuts.flatMap((group) => group.links).map(([name, href], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          url: `https://deesheng.food${href}`,
        })),
      },
    ],
  };

  return (
    <main>
      <JsonLd data={organization} />
      <FactoryHero />

      <section className="proof-band">
        <div className="shell proof-grid">
          {highlights.map(([value, label]) => (
            <div className="proof-item" key={value}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section shell catalog-section" id="products">
        <div className="section-heading split-heading catalogue-heading">
          <div>
            <p className="eyebrow">Korean food manufacturing for global buyers</p>
            <h2>Compare retail and foodservice packs.</h2>
          </div>
            <p>
              Qingdao Deesheng Hengxin Food Co., Ltd. supplies importers, distributors and foodservice buyers.
              Select a product to check pack options and request a sample or quote.
            </p>
        </div>
        <div className="primary-category-grid">
          {catalogCategories.map((category, index) => (
            <Link className="primary-category-card" href={`/products/${category.slug}/`} key={category.slug}>
              <img src={category.image} alt={category.imageAlt} width="1600" height="1000" loading="lazy" />
              <span className="primary-category-shade" aria-hidden="true" />
              <div className="primary-category-topline">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{category.eyebrow}</b>
              </div>
              <div className="primary-category-content">
                <h3>{category.name}</h3>
                <div className="primary-category-tags">
                  {categoryHighlights[category.slug].map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="primary-category-action">
                  <span>{category.items.length} products & variants</span>
                  <b aria-hidden="true">↗</b>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="center-action">
          <Link className="text-link" href="/products/">
            Search the complete product index <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="sourcing-shortcuts" aria-labelledby="sourcing-shortcuts-title">
        <div className="shell sourcing-shortcuts-layout">
          <div className="sourcing-shortcuts-intro">
            <p className="eyebrow eyebrow-light">Fast sourcing paths</p>
            <h2 id="sourcing-shortcuts-title">Go straight to the products buyers ask for most.</h2>
            <p>
              Review product applications, export packs, product-specific order quantities
              and the direct route to samples and quotation.
            </p>
          </div>
          <div className="sourcing-shortcuts-grid">
            {sourcingShortcuts.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <nav aria-label={group.title}>
                  {group.links.map(([name, href]) => (
                    <Link href={href} key={href}>
                      <span>{name}</span><b aria-hidden="true">→</b>
                    </Link>
                  ))}
                </nav>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-evidence">
        <div className="shell">
          <div className="home-evidence-main">
            <Link className="home-certificate-thumb" href="/quality-certifications/" aria-label="View Deesheng Food certification and assurance details">
              <div className="home-certificate-documents">
                {certificateDocumentPreviews.map((certificate) => (
                  <figure key={certificate.name}>
                    <img
                      src={certificate.image}
                      alt={`${certificate.name} certificate preview`}
                      width="200"
                      height="233"
                      loading="lazy"
                    />
                    <figcaption>{certificate.name}</figcaption>
                  </figure>
                ))}
              </div>
              <span>View certification details <b aria-hidden="true">↗</b></span>
            </Link>

            <div className="home-evidence-copy">
              <p className="eyebrow eyebrow-light">SHC HALAL documents</p>
              <h2>Which Korean sauces does the certificate cover?</h2>
              <p>
                The SHC annex lists specific sauces, including gochujang and soy garlic fried chicken sauce.
                Send your recipe, brand and destination so we can check the current entry for your item and production site.
                Ask your importer to confirm local requirements before printing a label.
              </p>
              <div className="home-evidence-tags" aria-label="Selected products available for HALAL scope review">
                {halalSauceSpotlight.map(([name, href]) => (
                  <Link href={href} key={name}>{name}</Link>
                ))}
              </div>
            </div>

            <aside className="home-evidence-facts" aria-label="HALAL certification facts">
              <dl>
                <div><dt>Issuer</dt><dd>SHC</dd></div>
                <div><dt>Product scope</dt><dd>Check by recipe and site</dd></div>
                <div><dt>Document access</dt><dd>Qualified B2B buyers</dd></div>
              </dl>
              <Link className="button button-light" href="/contact/?product=halal-documents">
                Request current documents <span aria-hidden="true">→</span>
              </Link>
            </aside>
          </div>

          <div className="home-assurance-heading">
            <div>
              <span>Buyer document checklist</span>
              <strong>What to verify for your product and market</strong>
            </div>
            <Link className="text-link" href="/quality-certifications/">Quality details <span aria-hidden="true">→</span></Link>
          </div>
          <div className="home-assurance-grid" aria-label="Certificates, registration, audits and industry references">
            {buyerChecks.map(([name, category, question]) => {
              const mark = certificateLogos.find((item) => item.name === name);
              return (
                <article className="home-assurance-card" key={name}>
                  {mark && (
                    <div><img src={mark.image} alt="" width="400" height="220" loading="lazy" /></div>
                  )}
                  <span>{category}</span>
                  <strong>{name}</strong>
                  <span>{question}</span>
                </article>
              );
            })}
          </div>
          <p className="home-assurance-note">
            FDA registration does not mean product approval. ASTA color values describe the spice being tested.
          </p>
        </div>
      </section>

      <section className="home-oem">
        <div className="shell">
          <div className="home-oem-heading">
            <div>
              <p className="eyebrow">OEM & private label</p>
              <h2>From brief to export-ready product.</h2>
            </div>
            <p>
              Standard products, flavor adjustment, private-label packaging and
              export support from one manufacturing team.
            </p>
            <Link className="button button-dark" href="/oem-private-label/">See how OEM works</Link>
          </div>
          <ol className="home-oem-steps">
            <li><span>01</span><div><h3>Define the brief</h3><p>Product, flavor, pack, channel and quantity.</p></div></li>
            <li><span>02</span><div><h3>Confirm samples</h3><p>Select a standard item or refine the formula.</p></div></li>
            <li><span>03</span><div><h3>Approve packaging</h3><p>Confirm label, artwork and export-ready pack.</p></div></li>
            <li><span>04</span><div><h3>Produce & ship</h3><p>Quality-controlled production and export documents.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="section shell partner-showcase">
        <div className="section-heading split-heading partner-heading">
          <div>
            <p className="eyebrow">Selected cooperation</p>
            <h2>Brands and buyers across global food markets.</h2>
          </div>
          <p>
            All 45 customer and cooperation brands shown in the supplied Deesheng
            corporate materials, spanning retail, food manufacturing and foodservice.
          </p>
        </div>
        <div className="partner-logo-grid" aria-label="Deesheng Food customer and cooperation brands">
          {partnerBrands.map((partner) => (
            <figure className="partner-logo-card" key={partner.name}>
              <img src={partner.image} alt={`${partner.name} cooperation brand logo`} width="800" height="400" loading="lazy" />
              <figcaption>{partner.name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="partner-note">Logos are reproduced from Deesheng corporate materials for factual cooperation reference. All third-party trademarks remain the property of their respective owners.</p>
      </section>

      <section className="section shell contact-cta-section">
        <div className="cta-panel">
          <div>
            <p className="eyebrow eyebrow-light">Direct export contact</p>
            <h2>Ask Kevin Wang for a sample or quote.</h2>
          </div>
          <div>
            <p>
              Send your product, pack size, destination market and estimated quantity.
              We’ll check the packing options and documents for your order.
            </p>
            <Link className="button button-light" href="/contact/">
              Contact Deesheng Food <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
