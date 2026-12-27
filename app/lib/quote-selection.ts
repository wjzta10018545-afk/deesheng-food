export type QuoteItem = { code: string; label: string; packs: string[] };
const topics: Record<string, string> = {
  "halal-documents": "Halal document review",
  "halal-sauces": "Korean sauces — halal scope review",
  documents: "Product specifications and documents",
  oem: "OEM / private label",
  "buyer-faq": "Product sourcing question",
};

// Use the actual catalogue label (including cut/variant), never an arbitrary pack from a URL.
export function resolveQuoteSelection(search: string, options: QuoteItem[]) {
  const query = new URLSearchParams(search);
  const value = (key: string) => query.getAll(key).length === 1 ? query.get(key)!.trim() : "";
  const code = value("product");
  const match = options.find(item => item.code === code) || options.find(item => item.label === code);
  const chosenPack = value("pack");
  const country = ["Singapore", "Mongolia"].find(market => code === "Korean food supply for " + market);
  const label = match?.label || (Object.hasOwn(topics, code) ? topics[code] : country ? code : "");
  return {
    product: label, country: country || "",
    packing: match && match.packs.includes(chosenPack) ? chosenPack
      : !query.has("pack") && match?.packs.length === 1 ? match.packs[0] : "",
    packs: match?.packs || [],
    invalidPack: query.has("pack") && (!chosenPack || !match?.packs.includes(chosenPack)),
  };
}

export function quoteLink(code: string, pack: string) {
  return "/contact/?product=" + encodeURIComponent(code) + "&pack=" + encodeURIComponent(pack) + "#quote-request";
}
