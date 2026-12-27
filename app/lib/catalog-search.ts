import type { CatalogItem } from "../data/catalog";

type SearchItem = CatalogItem & { categorySlug: string; categoryName: string };

// Apply alternate names only to the corresponding catalogue entries. A shared
// detail page (e.g. white, washed and stir-fried kimchi) is not a synonym list.
const aliases = new Map([
  ["gochujang", "chili paste red pepper paste"],
  ["classic-buldak-sauce", "buldak"],
  ["creamy-buldak-sauce", "buldak"],
  ["tteokbokki-sauce", "tteokbokki"],
  ["creamy-tteokbokki-sauce", "tteokbokki"],
  ["fine-korean-chili-powder", "gochugaru"],
  ["coarse-korean-chili-powder", "gochugaru"],
  ["scallion-kimchi", "scallion"],
  ["cabbage-kimchi-jars", "mat cut"],
]);

function tokens(text: string): string[] {
  return text.normalize("NFKC").toLowerCase()
    .replace(/(\d)\s*(kg|g|ml|l)\b/g, "$1$2")
    .replace(/\b(?:chilli|chillies|chilies)\b/g, "chili")
    .replace(/\b(sauce|bottle|jar|pouch|carton|tub|bag|pack|scallion)s\b/g, "$1")
    .replace(/\bpouches\b/g, "pouch")
    .match(/\d+(?:\.\d+)?(?:kg|g|ml|l)?|\p{L}+/gu) ?? [];
}

const buyingTerms = new Set(["wholesale", "supplier", "manufacturer", "packaging", "packing", "and"]);

export function searchCatalog(items: SearchItem[], query: string, category = "all") {
  const terms = tokens(query).filter(term => !buyingTerms.has(term));
  return items.filter(item => {
    if (category !== "all" && item.categorySlug !== category) return false;
    if (!terms.length) return true;

    // Gochujang powder is a separate seasoning, not a pack of chili paste.
    if (terms.includes("gochujang") && item.name === "Korean Gochujang Powder" && !terms.includes("powder")) return false;
    const cut = item.name === "Cabbage Kimchi — Mat" ? "cut" : item.name === "Cabbage Kimchi — Mini Mat" ? "diced" : "";
    const name = tokens([item.name, item.nameKo, aliases.get(item.detailSlug ?? ""), cut].join(" "));
    const group = tokens(item.group);
    const family = tokens(item.categoryName);
    // Broad headings describe many different products. Do not combine, for
    // example, the coating-mix group with a marinade's individual name.
    if ([group, family].some(words => words.length === terms.length && words.every((word, i) => word === terms[i]))) return true;
    if (!/[,/&]/.test(item.group)) name.push(...group);
    if (family.includes("korean")) name.push("korean");
    if (family.includes("frozen")) name.push("frozen");

    // Match every requested attribute on one variant and one pack, never
    // combining the weight of a pouch with the format of a different bottle.
    const packs = item.packSpecifications?.map(p => [p.variant, p.pack, p.dimensionsMm].join(" ")) ?? item.packing.split(";");
    return packs.some(pack => {
      const words = new Set([...name, ...tokens(pack)]);
      if (words.has("foodservice")) words.add("bulk");
      return terms.every(term => words.has(term) || (/^[가-힣]+$/.test(term) && item.nameKo?.includes(term)));
    });
  });
}
