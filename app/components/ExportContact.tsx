import { JsonLd } from "./JsonLd";

const sales = {
  "@type": "ContactPoint", "@id": "https://deesheng.food/contact/#export-sales",
  name: "Kevin Wang", contactType: "Export sales", telephone: "+8615621089573",
  email: "info@deesheng.food", url: "https://wa.me/8615621089573",
  availableLanguage: ["English", "Chinese"],
};

// The contact and both working links are present in the HTML before hydration.
export function ExportContact({ product }: { product: string }) {
  const message = encodeURIComponent([
    "Hello Kevin, I’m contacting Deesheng Food about " + product + ".",
    "Company:", "Destination market:", "Product or flavor:", "Preferred pack:", "Quantity (cartons):",
    "Sample, quotation or document request:",
  ].join("\n"));
  return (
    <aside className="export-contact" aria-label="Deesheng Food export sales">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization",
        "@id": "https://deesheng.food/#organization", name: "Qingdao Deesheng Hengxin Food Co., Ltd.",
        url: "https://deesheng.food/", contactPoint: sales }} />
      <div className="export-contact-who"><strong>Kevin Wang</strong><span>Deesheng Food · Export sales</span></div>
      <div className="export-contact-links">
        <a href={"https://wa.me/8615621089573?text=" + message} target="_blank" rel="noopener noreferrer">
          <span>WhatsApp</span> +86 156 2108 9573
        </a>
        <a href={"mailto:info@deesheng.food?subject=" + encodeURIComponent("Deesheng Food | " + product) + "&body=" + message}>
          <span>Email</span> info@deesheng.food
        </a>
      </div>
    </aside>
  );
}
