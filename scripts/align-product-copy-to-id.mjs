import fs from "fs";
import path from "path";

const root = process.cwd();
const productsPath = path.join(root, "src/lib/constants/products.ts");

const audience = {
  kids: "kids who need comfort for daily movement",
  teen: "teens who want trend-forward everyday outfits",
  youth: "youth and young adults who want versatile smart-casual style",
  adult: "adults who want polished wardrobe staples",
};

const stopWords = new Set(["and", "or", "of", "the", "with", "for"]);
const replacements = new Map([
  ["tee", "Tee"],
  ["tees", "Tees"],
  ["t", "T"],
  ["shirt", "Shirt"],
  ["shirts", "Shirts"],
  ["hoodie", "Hoodie"],
  ["hooded", "Hooded"],
  ["joggers", "Joggers"],
  ["jogger", "Jogger"],
  ["pants", "Pants"],
  ["trousers", "Trousers"],
  ["polo", "Polo"],
  ["zip", "Zip"],
  ["upf", "UPF"],
  ["pj", "Pajama"],
  ["pjs", "Pajamas"],
  ["denim", "Denim"],
  ["overshirt", "Overshirt"],
  ["tshirt", "T-Shirt"],
  ["tshirts", "T-Shirts"],
  ["longline", "Longline"],
]);

const text = fs.readFileSync(productsPath, "utf8");
const match = text.match(
  /export const FALLBACK_PRODUCTS: Product\[] = (\[[\s\S]*\]);\s*$/,
);

if (!match) {
  throw new Error("Could not parse FALLBACK_PRODUCTS from products.ts");
}

const products = JSON.parse(match[1]);

function toTitleFromSlug(slug) {
  const words = slug.split("-").filter(Boolean);
  return words
    .map((word, index) => {
      const raw = word.toLowerCase();
      if (replacements.has(raw)) return replacements.get(raw);
      if (index > 0 && stopWords.has(raw)) return raw;
      return raw.charAt(0).toUpperCase() + raw.slice(1);
    })
    .join(" ")
    .replace(/\bTee Shirt\b/g, "T-Shirt")
    .replace(/\bZip Hoodie\b/g, "Zip-Up Hoodie")
    .replace(/\bPj\b/g, "Pajama");
}

for (const product of products) {
  const parts = String(product.id).split("-");
  const slug = parts.slice(2).join("-");
  const name = toTitleFromSlug(slug);
  const category = product.category;
  product.name = name;
  product.description = `A ${name.toLowerCase()} designed for ${audience[category]}.`;
}

const updated =
  text.slice(0, match.index) +
  `export const FALLBACK_PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};\n`;

fs.writeFileSync(productsPath, updated, "utf8");
console.log(`Updated ${products.length} products from ID slugs.`);
