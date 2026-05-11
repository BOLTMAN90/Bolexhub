import fs from "fs";
import path from "path";

const root = process.cwd();
const productsPath = path.join(root, "src/lib/constants/products.ts");

const categoryGarments = {
  kids: [
    "Cotton T-Shirt",
    "Jogger Set",
    "Zip Hoodie",
    "Denim Jacket",
    "Crewneck Sweatshirt",
    "Polo Shirt",
    "Knit Cardigan",
    "Cargo Pants",
    "Puffer Jacket",
    "Pleated Dress",
  ],
  teen: [
    "Oversized Hoodie",
    "Relaxed T-Shirt",
    "Straight Jeans",
    "Track Jacket",
    "Cargo Trousers",
    "Bomber Jacket",
    "Rib Knit Top",
    "Denim Shirt",
    "Longline Coat",
    "Wide-Leg Pants",
  ],
  youth: [
    "Oxford Shirt",
    "Tailored Blazer",
    "Relaxed Chinos",
    "Knit Polo",
    "Wool Cardigan",
    "Classic Trench",
    "Structured Shirt Jacket",
    "Tapered Trousers",
    "Crew Neck Tee",
    "Denim Overshirt",
  ],
  adult: [
    "Premium Blazer",
    "Tailored Shirt",
    "Wool Overcoat",
    "Pleated Trousers",
    "Fine Knit Sweater",
    "Cotton Polo",
    "Classic Trench Coat",
    "Straight-Leg Jeans",
    "Relaxed Cardigan",
    "Silk Blend Dress",
  ],
};

const adjectives = [
  "Classic",
  "Modern",
  "Essential",
  "Refined",
  "Signature",
  "Everyday",
  "Premium",
  "Soft-Touch",
  "Lightweight",
  "Studio",
];

const fitDescriptors = {
  kids: "comfortable fit for active movement",
  teen: "trend-led silhouette with day-to-day comfort",
  youth: "clean, versatile fit for campus and weekends",
  adult: "polished fit for work, travel, and occasions",
};

const text = fs.readFileSync(productsPath, "utf8");
const match = text.match(
  /export const FALLBACK_PRODUCTS: Product\[] = (\[[\s\S]*\]);\s*$/,
);

if (!match) {
  throw new Error("Could not parse FALLBACK_PRODUCTS from products.ts");
}

const products = JSON.parse(match[1]);
const counters = { kids: 0, teen: 0, youth: 0, adult: 0 };

for (const product of products) {
  const category = product.category;
  const idx = counters[category];
  const garment = categoryGarments[category][idx % categoryGarments[category].length];
  const adjective = adjectives[Math.floor(idx / 10) % adjectives.length];
  product.name = `${adjective} ${garment}`;
  product.description = `A ${garment.toLowerCase()} with a ${fitDescriptors[category]}.`;
  counters[category] += 1;
}

const updated =
  text.slice(0, match.index) +
  `export const FALLBACK_PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};\n`;

fs.writeFileSync(productsPath, updated, "utf8");
console.log("Updated product names/descriptions:", counters);
