import assert from "node:assert/strict";
import test from "node:test";
import { quoteLink, resolveQuoteSelection } from "../app/lib/quote-selection.ts";
import { resolveInquirySource, attributedContactUrl } from "../app/lib/inquiry-source.ts";
const options = [
  { code: "gochujang", label: "Gochujang — Korean Chili Paste", packs: ["500 g tub × 20", "14 kg foodservice carton"] },
  { code: "kimchi-cabbage-kimchi-whole", label: "Cabbage Kimchi — Whole", packs: ["10 kg carton", "5 kg carton", "5 kg bag × 2"] },
  { code: "kimchi-test", label: "Single pack example", packs: ["300 g × 36"] },
];

test("a quotation keeps the exact pack and cut, even for equal gross weights", () => {
  for (const {code, label, packs} of options) for (const pack of packs) {
    const href = new URL(quoteLink(code, pack), "https://deesheng.food");
    assert.equal(href.pathname + href.hash, "/contact/#quote-request");
    const draft = resolveQuoteSelection(href.search, options);
    assert.equal(draft.product, label);
    assert.equal(draft.packing, pack);
    assert.equal(draft.invalidPack, false);
  }
  assert.equal(resolveQuoteSelection("?product=gochujang", options).packing, "");
  assert.equal(resolveQuoteSelection("?product=kimchi-test", options).packing, "300 g × 36");
  assert.equal(resolveQuoteSelection("?product=Korean%20food%20supply%20for%20Singapore", options).country, "Singapore");
});
test("a mismatched or repeated pack never turns into a valid order", () => {
  for (const search of ["?product=gochujang&pack=10%20kg%20carton", "?product=kimchi-test&pack=abc", "?product=gochujang&pack=invalid&pack=14%20kg%20foodservice%20carton"]) {
    const selection = resolveQuoteSelection(search, options);
    assert.equal(selection.packing, "");
    assert.equal(selection.invalidPack, true);
  }
  for (const code of ["__proto__", "constructor", "unknown", "gochujang&product=kimchi-test"]) {
    assert.equal(resolveQuoteSelection("?product=" + code, options).product, "");
  }
});
test("a fresh external referral replaces stale paid attribution, including in an email draft", () => {
  const ad = resolveInquirySource("https://deesheng.food/?utm_source=chatgpt&utm_medium=paid&utm_content=old", "");
  const source = resolveInquirySource("https://deesheng.food/product/gochujang/", "https://chatgpt.com/", ad);
  assert.equal(source.medium, "referral");
  assert.equal(source.content, "");
  const mail = attributedContactUrl("mailto:info@deesheng.food", source, "/contact/");
  assert.match(mail,/Hello%20Kevin/);
  assert.match(new URL(mail).searchParams.get("body"), /chatgpt.com \/ referral[\s\S]*Entry page: \/product\/gochujang\//);
});
