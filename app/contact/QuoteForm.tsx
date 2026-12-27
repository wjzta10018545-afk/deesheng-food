"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { trackAnalyticsEvent } from "../components/GoogleAnalytics";
import { resolveQuoteSelection, type QuoteItem } from "../lib/quote-selection";
import { getInquirySource, inquirySourceLines } from "../lib/inquiry-source";
import { inquiryLimits, validateInquiry, type InquiryErrors, type InquiryField } from "../lib/inquiry-validation";

const INQUIRY_API = "https://deesheng-food.wjzta10018545.chatgpt.site/api/inquiries";

export function QuoteForm({ initialProduct = "", options = [] }: { initialProduct?: string; options?: QuoteItem[] }) {
  const [draft, setDraft] = useState("");
  const [packOptions, setPackOptions] = useState<string[]>([]);
  const [checkPack, setCheckPack] = useState(false);
  const [copied, setCopied] = useState(false);
  const [recorded, setRecorded] = useState<boolean | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [links, setLinks] = useState({ email: "", whatsapp: "" });
  const [messageLength, setMessageLength] = useState(0);
  const productInput = useRef<HTMLInputElement>(null);

  const packingInput = useRef<HTMLInputElement>(null);
  const countryInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Wait for the browser to restore any existing fields before applying a URL selection.
    const frame = window.requestAnimationFrame(() => {
      const item = resolveQuoteSelection(window.location.search, options);
      if (productInput.current && !productInput.current.value && item.product) {
        productInput.current.value = item.product;
        if (packingInput.current && !packingInput.current.value) packingInput.current.value = item.packing;
        if (countryInput.current && !countryInput.current.value) countryInput.current.value = item.country;
        setPackOptions(item.packs);
      }
      setCheckPack(item.invalidPack);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [options]);

  function editProduct() {
    // A pack inherited from a different product must never silently carry over.
    if (packingInput.current && packOptions.includes(packingInput.current.value)) packingInput.current.value = "";
    setPackOptions([]);
    setCheckPack(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (preparing) return;
    const email = (event.nativeEvent as SubmitEvent | undefined)?.submitter?.getAttribute("value") === "email";
    const method = email ? "email_quote_form" : "whatsapp_quote_form";
    const form = new FormData(event.currentTarget);
    const source = getInquirySource();
    const sourceLines = inquirySourceLines(source, location.pathname);
    const fields = Object.fromEntries(["company", "country", "businessType", "product", "packing", "quantity", "channel", "message", "contact"]
      .map((key) => [key, String(form.get(key) || "")]));
    const checked = validateInquiry({ ...fields, ...source, inquiryPath: location.pathname });
    setErrors(checked.errors);
    if (!checked.valid) {
      const first = event.currentTarget.elements.namedItem(Object.keys(checked.errors)[0]);
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    setPreparing(true);
    const reference = "DS-" + (window.crypto?.randomUUID?.().slice(0, 8) || Date.now().toString(36)).toUpperCase();
    const discovery = String(form.get("discovery") || "");
    const notes = [`Inquiry reference: ${reference}`, ...(discovery ? [`Buyer-reported source: ${discovery}`] : [])];
    // The current API accepts only the existing fields. Preserve the entire buyer message.
    const saved = [checked.values.message, ...notes].filter(Boolean).join("\n");
    if (saved.length <= inquiryLimits.message) checked.values.message = saved;
    const lines = [
      "Hello Kevin, I would like to request a B2B quotation from Deesheng Food.",
      "",
      `Company: ${form.get("company") || "Not provided"}`,
      ...(checked.values.contact ? [`Reply contact: ${checked.values.contact}`] : []),
      `Country / market: ${form.get("country") || "Not provided"}`,
      `Business type: ${form.get("businessType") || "Not provided"}`,
      `Product(s): ${form.get("product") || "Not provided"}`,
      `Pack size: ${form.get("packing") || "To be discussed"}`,
      `Estimated quantity: ${form.get("quantity") || "To be discussed"}`,
      `Sales channel: ${form.get("channel") || "Not provided"}`,
      `Requirements: ${form.get("message") || "None added"}`,
      "",
      ...notes,
      ...sourceLines,
    ];
    const text = lines.join("\n");
    const whatsapp = "https://wa.me/8615621089573?text=" + encodeURIComponent(text);
    const mailto = "mailto:info@deesheng.food?subject=" + encodeURIComponent("Deesheng Food export inquiry " + reference) + "&body=" + encodeURIComponent(text);
    setDraft(text);
    setLinks({ email: mailto, whatsapp });
    setRecorded(null);
    setCopied(false);
    if (email) {
      window.location.assign(mailto);
    } else {
      const inquiryTab = window.open(whatsapp, "_blank");
      if (inquiryTab) inquiryTab.opener = null;
    }
    trackAnalyticsEvent("inquiry_prepared", { method });
    try {
      const recording = fetch(INQUIRY_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checked.values),
        keepalive: true,
        signal: AbortSignal.timeout(6000),
      });
      const response = await recording;
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 400 && result.fields) setErrors(result.fields);
        throw new Error("Inquiry was not recorded");
      }
      if (!result.id || result.status !== "prepared") throw new Error("Invalid inquiry response");
      setRecorded(true);
      trackAnalyticsEvent("inquiry_recorded", { method });
    } catch {
      setRecorded(false);
      trackAnalyticsEvent("inquiry_record_failed", { method });
    } finally {
      setPreparing(false);
    }
  }

  const fieldProps = (name: InquiryField) => ({
    id: `inquiry-${name}`, name, maxLength: inquiryLimits[name],
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `inquiry-${name}-error` : undefined,
  });
  const fieldError = (name: InquiryField) => errors[name]
    ? <small id={`inquiry-${name}-error`}>{errors[name]}</small> : null;

  return (
    <form id="quote-request" method="post" className="quote-form" onSubmit={handleSubmit} onInput={() => { if (draft) setDraft(""); }}>
      <noscript>Please use the WhatsApp or email links above. The quote builder requires JavaScript.</noscript>
      {checkPack && <p className="form-success" role="status">We could not match that pack to this product. Please enter the pack you need below.</p>}
      <div className="form-grid">
        <label><span>Company name *</span><input {...fieldProps("company")} required placeholder="Your company" autoComplete="organization" />{fieldError("company")}</label>
        <label><span>Country / target market *</span><input {...fieldProps("country")} ref={countryInput} required placeholder="e.g. Malaysia" autoComplete="country-name" />{fieldError("country")}</label>
        <label><span>Business type *</span><select name="businessType" required defaultValue=""><option value="" disabled>Select one</option><option>Importer / Distributor</option><option>Food brand / Private label</option><option>Foodservice / Restaurant supplier</option><option>Supermarket / Retail buyer</option><option>Food manufacturer</option><option>Other B2B buyer</option></select></label>
        <label><span>Sales channel</span><input {...fieldProps("channel")} placeholder="Supermarket, restaurant, wholesale…" />{fieldError("channel")}</label>
        <label className="form-span-2"><span>Email or WhatsApp (optional)</span><input {...fieldProps("contact")} placeholder="Email address or WhatsApp number with country code" autoComplete="off" /><small>Include a reply address or number in case we need to follow up on the saved request.</small>{fieldError("contact")}</label>
        <label className="form-span-2"><span>Product or product family *</span><input {...fieldProps("product")} ref={productInput} onChange={editProduct} required defaultValue={initialProduct} placeholder="e.g. 500 g gochujang, fried chicken sauces" />{fieldError("product")}</label>
        <label><span>Preferred pack size</span><input {...fieldProps("packing")} ref={packingInput} list="pack-suggestions" onChange={() => setCheckPack(false)} placeholder="e.g. 500 g × 20 / carton" />
          <datalist id="pack-suggestions">{packOptions.map(pack => <option key={pack} value={pack} />)}</datalist>{fieldError("packing")}</label>
        <label><span>Estimated order quantity *</span><input {...fieldProps("quantity")} required placeholder="Cartons or container plan" />{fieldError("quantity")}</label>
        <label className="form-span-2"><span>Requirements</span><textarea {...fieldProps("message")} rows={5} onChange={(event) => setMessageLength(event.currentTarget.value.length)} placeholder="Flavor, OEM label, certification, sample or other requirements" /><small>{messageLength} / {inquiryLimits.message} characters. You can add more details in your app.</small>{fieldError("message")}</label>
        <label className="form-span-2"><span>How did you find us? (optional)</span>
          <select name="discovery" defaultValue="">
            <option value="">Choose if known</option>
            <option>ChatGPT</option><option>Gemini</option><option>Google AI Overview</option>
            <option>Google Search</option><option>Other AI assistant</option><option>Advertisement</option>
            <option>Referral or other</option>
          </select>
        </label>
      </div>
      {Object.keys(errors).length > 0 && <p className="form-success" role="alert">Please check the highlighted fields. Your details are still here.</p>}
      <div className="form-consent">
        <p>Preparing a draft also submits these details and the referring page to Deesheng Food for follow-up. Review the draft and press Send in your app.</p>
        <div className="quote-actions">
          <button className="button button-primary" type="submit" value="whatsapp" disabled={preparing}>Prepare WhatsApp ↗</button>
          <button className="button button-ghost" type="submit" value="email" disabled={preparing}>Prepare email ↗</button>
        </div>
      </div>
      {draft && <section className="quote-draft" aria-label="Inquiry draft">
        <p role="status">{recorded === null ? "Saving your request…" : recorded ? "Draft saved on the website." : "Website save could not be confirmed."} Please press Send in your app to contact Kevin.</p>
        <p>If your app did not open, try another option or copy the message to info@deesheng.food.</p>
        <div className="quote-actions">
          <button type="button" onClick={() => window.open(links.whatsapp, "_blank", "noopener,noreferrer")}>Open WhatsApp</button>
          <button type="button" onClick={() => window.location.assign(links.email)}>Open email</button>
          <button type="button" onClick={async () => {
            try { await navigator.clipboard.writeText(draft); setCopied(true); }
            catch { document.querySelector<HTMLTextAreaElement>("#quote-text")?.select(); }
          }}>{copied ? "Copied" : "Copy message"}</button>
        </div>
        <textarea readOnly id="quote-text" rows={7} aria-label="Your inquiry, ready to copy" value={draft} />
      </section>}
    </form>
  );
}
