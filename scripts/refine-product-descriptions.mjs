import fs from "fs";
import path from "path";

const productsPath = path.join(
  process.cwd(),
  "src/lib/constants/products.ts",
);

const audience = {
  kids: "kids who need comfort for daily movement",
  teen: "teens who want trend-forward everyday outfits",
  youth: "youth and young adults who want versatile smart-casual style",
  adult: "adults who want polished wardrobe staples",
};

const text = fs.readFileSync(productsPath, "utf8");
const match = text.match(
  /export const FALLBACK_PRODUCTS: Product\[] = (\[[\s\S]*\]);\s*$/,
);

if (!match) {
  throw new Error("Could not parse FALLBACK_PRODUCTS.");
}

const products = JSON.parse(match[1]);
for (const product of products) {
  product.description = `${product.name} designed for ${audience[product.category]}.`;
}

const updated =
  text.slice(0, match.index) +
  `export const FALLBACK_PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};\n`;
fs.writeFileSync(productsPath, updated, "utf8");

console.log(`Refined ${products.length} product descriptions.`);
