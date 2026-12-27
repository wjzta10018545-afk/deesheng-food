import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";
import { searchCatalog } from "../app/lib/catalog-search.ts";

// Load the current catalogue just as the catalogue reference generator does.
const file = new URL("../app/data/catalog.ts", import.meta.url);
const compiled = ts.transpileModule(await readFile(file, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText;
const catalogModule = { exports: {} };
vm.runInNewContext(compiled, { module: catalogModule, exports: catalogModule.exports, require: createRequire(file) });
const items = Array.from(catalogModule.exports.allCatalogItems);
const find = (query, category) => searchCatalog(items, query, category).map(item => item.name);

test("empty search preserves all products, category filters and order", () => {
  assert.equal(items.length, 272);
  assert.deepEqual(searchCatalog(items, "  "), items);
  assert.deepEqual(searchCatalog(items, "", "kimchi"), items.filter(item => item.categorySlug === "kimchi"));
  assert.deepEqual(find("gochujang 14kg", "kimchi"), []);
});

test("paste, seasoning, coating and sauce queries match only the requested products", () => {
  for (const query of ["bulk gochujang", "gochujang 14kg", "14 KG Gochujang"]) {
    assert.deepEqual(find(query), ["Korean Gochujang — 14 kg Foodservice"]);
  }
  assert.equal(find("gochujang packaging").length, 3);
  assert.equal(find("gochugaru").length, 4);
  assert.deepEqual(find("chili"), find("chilli"));
  assert.deepEqual(find("chicken coating mix"), ["Original Fried Chicken Coating Mix", "Golden Fried Chicken Coating Mix"]);
  assert.deepEqual(find("fried chicken sauce bottle"), ["Garlic Soy Fried Chicken Sauce", "Sweet & Spicy Fried Chicken Sauce"]);
  assert.deepEqual(find("tteokbokki sauce"), ["Classic Stir-fried Rice Cake Sauce", "Creamy Stir-fried Rice Cake Sauce"]);
  assert.equal(find("buldak").length, 4);
});

test("kimchi names, cuts and Korean text stay specific to each variant", () => {
  assert.ok(find("kimchi wholesale").length > 10);
  assert.deepEqual(find("washed kimchi"), ["Washed Kimchi"]);
  assert.deepEqual(find("씻은김치"), ["Washed Kimchi"]);
  assert.deepEqual(find("radish kimchi"), ["Chonggak Kimchi", "Kkakdugi Kimchi", "Nabak Kimchi", "Yeolmu Kimchi"]);
  assert.deepEqual(find("scallion kimchi"), ["Spring Onion Kimchi", "Green Onion Kimchi"]);
  assert.deepEqual(find("kimchi 480g jar"), ["Cabbage Kimchi — Retail Jar"]);
  assert.deepEqual(find("diced cabbage kimchi"), ["Cabbage Kimchi — Mini Mat"]);
});

test("search does not invent combinations, certification or unlisted packing", () => {
  for (const query of ["soy mustard", "halal", "halal gochujang", "gochujang 4kg", "fried chicken sauce 1kg bottle"]) {
    assert.deepEqual(find(query), [], query);
  }
});
