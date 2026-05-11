import type { Product, ProductCategory } from "@/types/product";

export const PRODUCT_CATEGORIES: Array<{
  value: ProductCategory;
  label: string;
}> = [
  { value: "kids", label: "Kids" },
  { value: "teen", label: "Teen" },
  { value: "youth", label: "Youth" },
  { value: "adult", label: "Adult" },
];

export const FALLBACK_PRODUCTS: Product[] = [
  {
    "id": "kids-01-soft-jersey-tee",
    "name": "Soft Jersey Tee",
    "description": "Soft Jersey Tee designed for kids who need comfort for daily movement.",
    "price": 26,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1675183690442-b5de4b8a3571?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "kids-02-playground-joggers",
    "name": "Playground Joggers",
    "description": "Playground Joggers designed for kids who need comfort for daily movement.",
    "price": 40,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1758782213532-bbb5fd89885e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-03-rain-shell-jacket",
    "name": "Rain Shell Jacket",
    "description": "Rain Shell Jacket designed for kids who need comfort for daily movement.",
    "price": 29,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1685770101390-58e99f56202e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-04-color-pop-hoodie",
    "name": "Color Pop Hoodie",
    "description": "Color Pop Hoodie designed for kids who need comfort for daily movement.",
    "price": 26,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1560506840-ec148e82a604?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-05-weekend-denim-shorts",
    "name": "Weekend Denim Shorts",
    "description": "Weekend Denim Shorts designed for kids who need comfort for daily movement.",
    "price": 43,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1755534537548-f0692ae3dcb0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NXx8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-06-organic-zip-hoodie",
    "name": "Organic Zip-Up Hoodie",
    "description": "Organic Zip-Up Hoodie designed for kids who need comfort for daily movement.",
    "price": 49,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1760287363879-6012adab292c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Nnx8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-07-graphic-pocket-tee",
    "name": "Graphic Pocket Tee",
    "description": "Graphic Pocket Tee designed for kids who need comfort for daily movement.",
    "price": 35,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1707289439849-ff50d272e322?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8N3x8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-08-trail-sneaker-socks-pack",
    "name": "Trail Sneaker Socks Pack",
    "description": "Trail Sneaker Socks Pack designed for kids who need comfort for daily movement.",
    "price": 39,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1573309463326-92397f7b730d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OHx8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-09-sherpa-lined-parka",
    "name": "Sherpa Lined Parka",
    "description": "Sherpa Lined Parka designed for kids who need comfort for daily movement.",
    "price": 58,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1684164601275-2a2217a31dec?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OXx8dG9kZGxlciUyMG91dGZpdCUyMGNsb3RoaW5nfGVufDB8fHx8MTc3Nzk1ODAzNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-10-stripe-rugby-shirt",
    "name": "Stripe Rugby Shirt",
    "description": "Stripe Rugby Shirt designed for kids who need comfort for daily movement.",
    "price": 56,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1773901170639-5cc769ce1cfd?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTB8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-11-corduroy-overall-dress",
    "name": "Corduroy Overall Dress",
    "description": "Corduroy Overall Dress designed for kids who need comfort for daily movement.",
    "price": 44,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1613248948503-74857459cd73?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTF8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-12-velour-track-jacket",
    "name": "Velour Track Jacket",
    "description": "Velour Track Jacket designed for kids who need comfort for daily movement.",
    "price": 56,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1633382931031-4475750b6837?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTJ8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "kids-13-sun-hoodie-upf",
    "name": "Sun Hoodie UPF",
    "description": "Sun Hoodie UPF designed for kids who need comfort for daily movement.",
    "price": 71,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1755534537443-691e5d4d263c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTN8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-14-cargo-pocket-shorts",
    "name": "Cargo Pocket Shorts",
    "description": "Cargo Pocket Shorts designed for kids who need comfort for daily movement.",
    "price": 62,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1584270845191-5b392bf08e69?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTR8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-15-french-terry-romper",
    "name": "French Terry Romper",
    "description": "French Terry Romper designed for kids who need comfort for daily movement.",
    "price": 55,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1764883318039-22273d13c9df?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTV8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-16-puffer-vest-layer",
    "name": "Puffer Vest Layer",
    "description": "Puffer Vest Layer designed for kids who need comfort for daily movement.",
    "price": 73,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1763013258923-f8c06366abb5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTZ8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-17-bow-tie-occasion-set",
    "name": "Bow Tie Occasion Set",
    "description": "Bow Tie Occasion Set designed for kids who need comfort for daily movement.",
    "price": 81,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1691367782344-074f9739bdc1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTd8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-18-bubble-hem-dress",
    "name": "Bubble Hem Dress",
    "description": "Bubble Hem Dress designed for kids who need comfort for daily movement.",
    "price": 68,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1768399408789-3a5e1fac6166?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTh8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-19-thermal-legging-duo",
    "name": "Thermal Legging Duo",
    "description": "Thermal Legging Duo designed for kids who need comfort for daily movement.",
    "price": 69,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1770155468032-fe35d04b21f8?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTl8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-20-camo-print-windbreaker",
    "name": "Camo Print Windbreaker",
    "description": "Camo Print Windbreaker designed for kids who need comfort for daily movement.",
    "price": 88,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1775124849272-e8e48752061a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjB8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-21-pastel-knit-cardigan",
    "name": "Pastel Knit Cardigan",
    "description": "Pastel Knit Cardigan designed for kids who need comfort for daily movement.",
    "price": 89,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1755534537542-b430bd2f01a1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjF8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-22-athletic-mesh-shorts",
    "name": "Athletic Mesh Shorts",
    "description": "Athletic Mesh Shorts designed for kids who need comfort for daily movement.",
    "price": 75,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1763735134043-4ed4c163bcaa?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjJ8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-23-denim-chore-jacket",
    "name": "Denim Chore Jacket",
    "description": "Denim Chore Jacket designed for kids who need comfort for daily movement.",
    "price": 85,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1584858820878-ca1d45fb15b6?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjN8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "kids-24-sparkle-party-skirt",
    "name": "Sparkle Party Skirt",
    "description": "Sparkle Party Skirt designed for kids who need comfort for daily movement.",
    "price": 102,
    "category": "kids",
    "image_url": "https://images.unsplash.com/flagged/photo-1552359480-7cc7cce64868?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjR8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-25-snowflake-sweater",
    "name": "Snowflake Sweater",
    "description": "Snowflake Sweater designed for kids who need comfort for daily movement.",
    "price": 95,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1755534537453-d1e5670c1f18?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjV8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-26-convertible-mitten-clips",
    "name": "Convertible Mitten Clips",
    "description": "Convertible Mitten Clips designed for kids who need comfort for daily movement.",
    "price": 86,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1609823056967-e56294bf6921?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjZ8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-27-plaid-flannel-shirt",
    "name": "Plaid Flannel Shirt",
    "description": "Plaid Flannel Shirt designed for kids who need comfort for daily movement.",
    "price": 102,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1768383235583-99e9d8c836b0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjd8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-28-sandwich-lunch-tee-bundle",
    "name": "Sandwich Lunch Tee Bundle",
    "description": "Sandwich Lunch Tee Bundle designed for kids who need comfort for daily movement.",
    "price": 113,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1609823782420-098cc593b516?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjh8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-29-stretch-skinny-jeans",
    "name": "Stretch Skinny Jeans",
    "description": "Stretch Skinny Jeans designed for kids who need comfort for daily movement.",
    "price": 100,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1755534537628-537671d3edb5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjl8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-30-quilted-barn-coat",
    "name": "Quilted Barn Coat",
    "description": "Quilted Barn Coat designed for kids who need comfort for daily movement.",
    "price": 99,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1773393877246-dc72bac8ce67?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzB8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-31-tennis-polo-dress",
    "name": "Tennis Polo Dress",
    "description": "Tennis Polo Dress designed for kids who need comfort for daily movement.",
    "price": 119,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1770273329994-85ee2ce14ac9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzF8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-32-faux-fur-trim-parka",
    "name": "Faux Fur Trim Parka",
    "description": "Faux Fur Trim Parka designed for kids who need comfort for daily movement.",
    "price": 121,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1774702026035-516d1928720c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzJ8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-33-emoji-patch-backpack-tee",
    "name": "Emoji Patch Backpack Tee",
    "description": "Emoji Patch Backpack Tee designed for kids who need comfort for daily movement.",
    "price": 107,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1755534537523-cc92e660b0c0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzN8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-34-muslin-layer-set",
    "name": "Muslin Layer Set",
    "description": "Muslin Layer Set designed for kids who need comfort for daily movement.",
    "price": 115,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1772392414153-a67d98cc6b54?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzR8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "kids-35-skater-shoe-socks",
    "name": "Skater Shoe Socks",
    "description": "Skater Shoe Socks designed for kids who need comfort for daily movement.",
    "price": 133,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1758513422399-68a0aff34c8d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzV8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-36-bright-ski-baselayer",
    "name": "Bright Ski Baselayer",
    "description": "Bright Ski Baselayer designed for kids who need comfort for daily movement.",
    "price": 127,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1647565110523-0f7cb9bddaa2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzZ8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-37-painter-stripe-overalls",
    "name": "Painter Stripe Overalls",
    "description": "Painter Stripe Overalls designed for kids who need comfort for daily movement.",
    "price": 117,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1691367782367-2bd37f646abc?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzd8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-38-heart-patch-sweatshirt",
    "name": "Heart Patch Sweatshirt",
    "description": "Heart Patch Sweatshirt designed for kids who need comfort for daily movement.",
    "price": 132,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1761907474355-4de4fb0d4291?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzh8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-39-rainbow-terry-polo",
    "name": "Rainbow Terry Polo",
    "description": "Rainbow Terry Polo designed for kids who need comfort for daily movement.",
    "price": 145,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1768509197002-6bac59ccddbb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzl8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-40-forest-ranger-vest-set",
    "name": "Forest Ranger Vest Set",
    "description": "Forest Ranger Vest Set designed for kids who need comfort for daily movement.",
    "price": 133,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1770273329178-6364436d9e17?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDB8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-41-glow-trim-sneaker-tee",
    "name": "Glow Trim Sneaker Tee",
    "description": "Glow Trim Sneaker Tee designed for kids who need comfort for daily movement.",
    "price": 129,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1691367782576-316c6aa250d7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDF8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-42-mini-peacoat-wool-blend",
    "name": "Mini Peacoat Wool Blend",
    "description": "Mini Peacoat Wool Blend designed for kids who need comfort for daily movement.",
    "price": 148,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1770954179401-c069cf539be2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDJ8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-43-butterfly-sleeve-dress",
    "name": "Butterfly Sleeve Dress",
    "description": "Butterfly Sleeve Dress designed for kids who need comfort for daily movement.",
    "price": 154,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1769388921011-aa7cbfb2b5f3?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDN8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-44-camp-cabin-pj-set",
    "name": "Camp Cabin Pajama Set",
    "description": "Camp Cabin Pajama Set designed for kids who need comfort for daily movement.",
    "price": 140,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1774410252747-80eecdb3fe21?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDR8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-45-dino-spike-hoodie",
    "name": "Dino Spike Hoodie",
    "description": "Dino Spike Hoodie designed for kids who need comfort for daily movement.",
    "price": 145,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1755534537470-77e63d1fa9e7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDV8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "kids-46-seaside-swim-cover-up",
    "name": "Seaside Swim Cover Up",
    "description": "Seaside Swim Cover Up designed for kids who need comfort for daily movement.",
    "price": 164,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1768657892330-aa7403f50087?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDZ8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-47-scholar-cardigan-twinset",
    "name": "Scholar Cardigan Twinset",
    "description": "Scholar Cardigan Twinset designed for kids who need comfort for daily movement.",
    "price": 160,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1768625121007-817004c27c7b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDd8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-48-trail-mix-cargo-pants",
    "name": "Trail Mix Cargo Pants",
    "description": "Trail Mix Cargo Pants designed for kids who need comfort for daily movement.",
    "price": 148,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1758346974524-16ab94cb749b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDh8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-49-sticker-patch-denim",
    "name": "Sticker Patch Denim",
    "description": "Sticker Patch Denim designed for kids who need comfort for daily movement.",
    "price": 161,
    "category": "kids",
    "image_url": "https://plus.unsplash.com/premium_photo-1710024587933-60607c28de10?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDl8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "kids-50-bright-pom-beanie-set",
    "name": "Bright Pom Beanie Set",
    "description": "Bright Pom Beanie Set designed for kids who need comfort for daily movement.",
    "price": 165,
    "category": "kids",
    "image_url": "https://images.unsplash.com/photo-1767779734171-2e70034d7c4d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NTB8fHRvZGRsZXIlMjBvdXRmaXQlMjBjbG90aGluZ3xlbnwwfHx8fDE3Nzc5NTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-01-oversized-logo-hoodie",
    "name": "Oversized Logo Hoodie",
    "description": "Oversized Logo Hoodie designed for teens who want trend-forward everyday outfits.",
    "price": 39,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1687817746007-1d6028b5c314?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "teen-02-distressed-slim-jeans",
    "name": "Distressed Slim Jeans",
    "description": "Distressed Slim Jeans designed for teens who want trend-forward everyday outfits.",
    "price": 57,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1537203626302-cb08b9deb186?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-03-retro-sneaker-crew-socks",
    "name": "Retro Sneaker Crew Socks",
    "description": "Retro Sneaker Crew Socks designed for teens who want trend-forward everyday outfits.",
    "price": 43,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1754639627042-5fdc896d7242?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-04-quarter-zip-fleece",
    "name": "Quarter Zip Fleece",
    "description": "Quarter Zip Fleece designed for teens who want trend-forward everyday outfits.",
    "price": 39,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1626948683867-f1e940e63f0b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-05-cargo-parachute-pants",
    "name": "Cargo Parachute Pants",
    "description": "Cargo Parachute Pants designed for teens who want trend-forward everyday outfits.",
    "price": 61,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1687186953764-0eb93f919865?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NXx8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-06-varsity-wool-jacket",
    "name": "Varsity Wool Jacket",
    "description": "Varsity Wool Jacket designed for teens who want trend-forward everyday outfits.",
    "price": 69,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1603183282361-8222ed090deb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Nnx8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-07-basketball-practice-shorts",
    "name": "Basketball Practice Shorts",
    "description": "Basketball Practice Shorts designed for teens who want trend-forward everyday outfits.",
    "price": 51,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1587716372060-972a527e4f47?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8N3x8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-08-cord-cap-corduroy-shirt",
    "name": "Cord Cap Corduroy Shirt",
    "description": "Cord Cap Corduroy Shirt designed for teens who want trend-forward everyday outfits.",
    "price": 56,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1591771968477-90d1a32dfbab?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OHx8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-09-checkerboard-slip-on-fit-tee",
    "name": "Checkerboard Slip On Fit Tee",
    "description": "Checkerboard Slip On Fit Tee designed for teens who want trend-forward everyday outfits.",
    "price": 81,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1669824376681-2a999a6facb0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OXx8dGVlbiUyMHN0cmVldHdlYXIlMjBvdXRmaXR8ZW58MHx8fHwxNzc3OTU3ODEyfDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-10-acid-wash-tee-bundle",
    "name": "Acid Wash Tee Bundle",
    "description": "Acid Wash Tee Bundle designed for teens who want trend-forward everyday outfits.",
    "price": 78,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1566712473452-da271817b7be?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTB8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-11-reflective-wind-pants",
    "name": "Reflective Wind Pants",
    "description": "Reflective Wind Pants designed for teens who want trend-forward everyday outfits.",
    "price": 62,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1726839484617-96e9aa6ae993?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTF8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-12-sherpa-trucker-jacket",
    "name": "Sherpa Trucker Jacket",
    "description": "Sherpa Trucker Jacket designed for teens who want trend-forward everyday outfits.",
    "price": 77,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1633904955028-dcafe7675392?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTJ8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "teen-13-crop-bomber-layer",
    "name": "Crop Bomber Layer",
    "description": "Crop Bomber Layer designed for teens who want trend-forward everyday outfits.",
    "price": 97,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1687989651231-b20c9d92d3a9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTN8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-14-tech-stretch-chinos",
    "name": "Tech Stretch Chinos",
    "description": "Tech Stretch Chinos designed for teens who want trend-forward everyday outfits.",
    "price": 85,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1596246247700-bda63e6c44d8?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTR8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-15-monochrome-layer-set",
    "name": "Monochrome Layer Set",
    "description": "Monochrome Layer Set designed for teens who want trend-forward everyday outfits.",
    "price": 76,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1717602708525-1459c3e1637a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTV8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-16-studded-belt-skinny-jean",
    "name": "Studded Belt Skinny Jean",
    "description": "Studded Belt Skinny Jean designed for teens who want trend-forward everyday outfits.",
    "price": 99,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1633677863984-fff58f235a55?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTZ8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-17-campus-rugby-polo",
    "name": "Campus Rugby Polo",
    "description": "Campus Rugby Polo designed for teens who want trend-forward everyday outfits.",
    "price": 110,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1669703777565-05ec5f5dd7c4?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTd8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-18-graphic-anime-tee-capsule",
    "name": "Graphic Anime Tee Capsule",
    "description": "Graphic Anime Tee Capsule designed for teens who want trend-forward everyday outfits.",
    "price": 93,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1586979890513-996049fb0152?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTh8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-19-trail-runner-windbreaker",
    "name": "Trail Runner Windbreaker",
    "description": "Trail Runner Windbreaker designed for teens who want trend-forward everyday outfits.",
    "price": 95,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1549882742-221bee7dfa68?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTl8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-20-flannel-shacket",
    "name": "Flannel Shacket",
    "description": "Flannel Shacket designed for teens who want trend-forward everyday outfits.",
    "price": 120,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1618593167024-dd340e2f04a0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjB8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxMnww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-21-bucket-hat-outfit-tee",
    "name": "Bucket Hat Outfit Tee",
    "description": "Bucket Hat Outfit Tee designed for teens who want trend-forward everyday outfits.",
    "price": 120,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1773849092550-f9890bf4061b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjF8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-22-patchwork-denim-shorts",
    "name": "Patchwork Denim Shorts",
    "description": "Patchwork Denim Shorts designed for teens who want trend-forward everyday outfits.",
    "price": 103,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1668262958901-be41d1fca570?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjJ8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-23-stripe-tube-sock-pack",
    "name": "Stripe Tube Sock Pack",
    "description": "Stripe Tube Sock Pack designed for teens who want trend-forward everyday outfits.",
    "price": 116,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1611885716547-b81776448e95?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjN8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "teen-24-polar-fleece-zip-vest",
    "name": "Polar Fleece Zip Vest",
    "description": "Polar Fleece Zip Vest designed for teens who want trend-forward everyday outfits.",
    "price": 138,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1566712536869-2b3cfdd73075?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjR8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-25-minimal-chest-rig-tee",
    "name": "Minimal Chest Rig Tee",
    "description": "Minimal Chest Rig Tee designed for teens who want trend-forward everyday outfits.",
    "price": 128,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1682094419211-4015e3fade27?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjV8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-26-ball-cap-cord-hat-bundle",
    "name": "Ball Cap Cord Hat Bundle",
    "description": "Ball Cap Cord Hat Bundle designed for teens who want trend-forward everyday outfits.",
    "price": 116,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1768854303540-40495aaeb438?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjZ8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-27-pastel-track-jacket",
    "name": "Pastel Track Jacket",
    "description": "Pastel Track Jacket designed for teens who want trend-forward everyday outfits.",
    "price": 138,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1604423523847-d1e88bfad8e0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjd8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-28-ripstop-trek-shorts",
    "name": "Ripstop Trek Shorts",
    "description": "Ripstop Trek Shorts designed for teens who want trend-forward everyday outfits.",
    "price": 152,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1606306884979-d479eac29714?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjh8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-29-glow-festival-hoodie",
    "name": "Glow Festival Hoodie",
    "description": "Glow Festival Hoodie designed for teens who want trend-forward everyday outfits.",
    "price": 135,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1697183203082-1adbab812ea9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjl8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-30-deconstructed-hem-sweater",
    "name": "Deconstructed Hem Sweater",
    "description": "Deconstructed Hem Sweater designed for teens who want trend-forward everyday outfits.",
    "price": 134,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1699212512505-3fef3766b6e6?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzB8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-31-low-rise-bootcut-jean",
    "name": "Low Rise Bootcut Jean",
    "description": "Low Rise Bootcut Jean designed for teens who want trend-forward everyday outfits.",
    "price": 159,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1585282283404-5746976762b5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzF8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-32-embroidery-rose-tee",
    "name": "Embroidery Rose Tee",
    "description": "Embroidery Rose Tee designed for teens who want trend-forward everyday outfits.",
    "price": 162,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1582676333829-012426bedd6e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzJ8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-33-double-layer-tank",
    "name": "Double Layer Tank",
    "description": "Double Layer Tank designed for teens who want trend-forward everyday outfits.",
    "price": 144,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1707816501018-91c16faf4dc2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzN8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-34-motor-zip-moto-pant",
    "name": "Motor Zip Moto Pant",
    "description": "Motor Zip Moto Pant designed for teens who want trend-forward everyday outfits.",
    "price": 154,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1644955734676-9f24f7d4f929?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzR8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "teen-35-skate-chore-coat",
    "name": "Skate Chore Coat",
    "description": "Skate Chore Coat designed for teens who want trend-forward everyday outfits.",
    "price": 178,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1634204390335-d6b1c7dd3003?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzV8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-36-thermal-rib-mock-neck",
    "name": "Thermal Rib Mock Neck",
    "description": "Thermal Rib Mock Neck designed for teens who want trend-forward everyday outfits.",
    "price": 170,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1760551733031-92b871ae9c30?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzZ8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-37-tape-stripe-windbreaker",
    "name": "Tape Stripe Windbreaker",
    "description": "Tape Stripe Windbreaker designed for teens who want trend-forward everyday outfits.",
    "price": 157,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1687294575643-354642f8bbed?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzd8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-38-box-pleat-mini-skirt",
    "name": "Box Pleat Mini Skirt",
    "description": "Box Pleat Mini Skirt designed for teens who want trend-forward everyday outfits.",
    "price": 176,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1551910415-88dd03a1de04?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzh8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-39-pearl-snap-western-shirt",
    "name": "Pearl Snap Western Shirt",
    "description": "Pearl Snap Western Shirt designed for teens who want trend-forward everyday outfits.",
    "price": 193,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1614271888944-3445d03188a1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzl8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-40-digital-camo-cargo-short",
    "name": "Digital Camo Cargo Short",
    "description": "Digital Camo Cargo Short designed for teens who want trend-forward everyday outfits.",
    "price": 178,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1653630475613-1d1c1a5ad995?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDB8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxM3ww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-41-chenille-patch-hoodie",
    "name": "Chenille Patch Hoodie",
    "description": "Chenille Patch Hoodie designed for teens who want trend-forward everyday outfits.",
    "price": 173,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1687294575545-44fcc8761b6b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDF8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-42-tech-cargo-vest",
    "name": "Tech Cargo Vest",
    "description": "Tech Cargo Vest designed for teens who want trend-forward everyday outfits.",
    "price": 198,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1591364591452-621d59a1ec9b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDJ8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-43-wide-stripe-rugby-dress",
    "name": "Wide Stripe Rugby Dress",
    "description": "Wide Stripe Rugby Dress designed for teens who want trend-forward everyday outfits.",
    "price": 204,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1563960172057-218120383568?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDN8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-44-stacked-denim-jean",
    "name": "Stacked Denim Jean",
    "description": "Stacked Denim Jean designed for teens who want trend-forward everyday outfits.",
    "price": 186,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1713833767070-0c5729f7b759?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDR8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-45-reflective-puffer-vest",
    "name": "Reflective Puffer Vest",
    "description": "Reflective Puffer Vest designed for teens who want trend-forward everyday outfits.",
    "price": 193,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1664541336865-e6245767e761?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDV8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "teen-46-argyle-knit-sweater-vest",
    "name": "Argyle Knit Sweater Vest",
    "description": "Argyle Knit Sweater Vest designed for teens who want trend-forward everyday outfits.",
    "price": 217,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1599106692456-3f7f86d203ee?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDZ8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-47-paint-splatter-denim-jacket",
    "name": "Paint Splatter Denim Jacket",
    "description": "Paint Splatter Denim Jacket designed for teens who want trend-forward everyday outfits.",
    "price": 213,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1609644936755-268cce3f8bb2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDd8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-48-logo-tape-track-pants",
    "name": "Logo Tape Track Pants",
    "description": "Logo Tape Track Pants designed for teens who want trend-forward everyday outfits.",
    "price": 198,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1527254402522-c565413b0ec8?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDh8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-49-sunfade-overshirt",
    "name": "Sunfade Overshirt",
    "description": "Sunfade Overshirt designed for teens who want trend-forward everyday outfits.",
    "price": 214,
    "category": "teen",
    "image_url": "https://plus.unsplash.com/premium_photo-1687989651379-4769101a588f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDl8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "teen-50-contrast-stitch-carpenter-pant",
    "name": "Contrast Stitch Carpenter Pant",
    "description": "Contrast Stitch Carpenter Pant designed for teens who want trend-forward everyday outfits.",
    "price": 219,
    "category": "teen",
    "image_url": "https://images.unsplash.com/photo-1551279107-35979851b08a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NTB8fHRlZW4lMjBzdHJlZXR3ZWFyJTIwb3V0Zml0fGVufDB8fHx8MTc3Nzk1NzgxNHww&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-01-tailored-oxford-shirt",
    "name": "Tailored Oxford Shirt",
    "description": "Tailored Oxford Shirt designed for youth and young adults who want versatile smart-casual style.",
    "price": 52,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1664464229385-f23f28a14537?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "youth-02-relaxed-taper-denim",
    "name": "Relaxed Taper Denim",
    "description": "Relaxed Taper Denim designed for youth and young adults who want versatile smart-casual style.",
    "price": 76,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1776609308291-f643fc30ace5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-03-merino-crew-sweater",
    "name": "Merino Crew Sweater",
    "description": "Merino Crew Sweater designed for youth and young adults who want versatile smart-casual style.",
    "price": 57,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1774108448492-009e57116c43?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-04-technical-mac-coat",
    "name": "Technical Mac Coat",
    "description": "Technical Mac Coat designed for youth and young adults who want versatile smart-casual style.",
    "price": 52,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1758505805343-bcafd0b089bf?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-05-knit-polo-shirt",
    "name": "Knit Polo Shirt",
    "description": "Knit Polo Shirt designed for youth and young adults who want versatile smart-casual style.",
    "price": 81,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1703118952348-24b89f059f7c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NXx8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-06-satin-bomber-jacket",
    "name": "Satin Bomber Jacket",
    "description": "Satin Bomber Jacket designed for youth and young adults who want versatile smart-casual style.",
    "price": 91,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1771757025861-8a3977ec136f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Nnx8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-07-selvedge-straight-jean",
    "name": "Selvedge Straight Jean",
    "description": "Selvedge Straight Jean designed for youth and young adults who want versatile smart-casual style.",
    "price": 68,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760552069760-23765302abd1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8N3x8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-08-wool-blend-topcoat",
    "name": "Wool Blend Topcoat",
    "description": "Wool Blend Topcoat designed for youth and young adults who want versatile smart-casual style.",
    "price": 74,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1772501222551-5192a00125c1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OHx8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-09-relaxed-linen-blend-suit-separate-jacket",
    "name": "Relaxed Linen Blend Suit Separate Jacket",
    "description": "Relaxed Linen Blend Suit Separate Jacket designed for youth and young adults who want versatile smart-casual style.",
    "price": 107,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1687915076224-571fbc0897f6?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OXx8eW91bmclMjBhZHVsdCUyMG91dGZpdCUyMHN0cmVldHxlbnwwfHx8fDE3Nzc5NTgwNzd8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-10-jersey-travel-hoodie",
    "name": "Jersey Travel Hoodie",
    "description": "Jersey Travel Hoodie designed for youth and young adults who want versatile smart-casual style.",
    "price": 103,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1759861708832-6ecc913075b7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTB8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-11-pleated-wide-trouser",
    "name": "Pleated Wide Trouser",
    "description": "Pleated Wide Trouser designed for youth and young adults who want versatile smart-casual style.",
    "price": 82,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760551733465-a738946fd5cb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTF8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-12-minimal-mockneck-tee",
    "name": "Minimal Mockneck Tee",
    "description": "Minimal Mockneck Tee designed for youth and young adults who want versatile smart-casual style.",
    "price": 102,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1771759979260-98020875deba?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTJ8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "youth-13-leather-trim-sneaker-sock-kit",
    "name": "Leather Trim Sneaker Sock Kit",
    "description": "Leather Trim Sneaker Sock Kit designed for youth and young adults who want versatile smart-casual style.",
    "price": 129,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1687817745024-0f6bec9e4da2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTN8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-14-quilted-shirt-jacket",
    "name": "Quilted Shirt Jacket",
    "description": "Quilted Shirt Jacket designed for youth and young adults who want versatile smart-casual style.",
    "price": 113,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1769183960520-afd497a45ccd?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTR8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-15-stripe-breton-long-sleeve",
    "name": "Stripe Breton Long Sleeve",
    "description": "Stripe Breton Long Sleeve designed for youth and young adults who want versatile smart-casual style.",
    "price": 101,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760551732963-6b4eed857733?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTV8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-16-cashmere-blend-scarf-coat-set",
    "name": "Cashmere Blend Scarf Coat Set",
    "description": "Cashmere Blend Scarf Coat Set designed for youth and young adults who want versatile smart-casual style.",
    "price": 131,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760551600711-46929ae2f857?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTZ8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-17-garment-dyed-chino",
    "name": "Garment Dyed Chino",
    "description": "Garment Dyed Chino designed for youth and young adults who want versatile smart-casual style.",
    "price": 146,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1664464227912-a24e4259cc60?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTd8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-18-technical-stretch-blazer",
    "name": "Technical Stretch Blazer",
    "description": "Technical Stretch Blazer designed for youth and young adults who want versatile smart-casual style.",
    "price": 123,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1769183959537-a214a3057df0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTh8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-19-patch-pocket-chore-coat",
    "name": "Patch Pocket Chore Coat",
    "description": "Patch Pocket Chore Coat designed for youth and young adults who want versatile smart-casual style.",
    "price": 125,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1763385278844-e1d4606c1f54?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTl8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-20-slim-fit-turtleneck",
    "name": "Slim Fit Turtleneck",
    "description": "Slim Fit Turtleneck designed for youth and young adults who want versatile smart-casual style.",
    "price": 159,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1769238507040-b9b325ccb25d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjB8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc3fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-21-hybrid-swim-short",
    "name": "Hybrid Swim Short",
    "description": "Hybrid Swim Short designed for youth and young adults who want versatile smart-casual style.",
    "price": 159,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1703118812945-6d4578c0c6f6?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjF8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-22-canvas-belted-trench",
    "name": "Canvas Belted Trench",
    "description": "Canvas Belted Trench designed for youth and young adults who want versatile smart-casual style.",
    "price": 136,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1774254379215-aebb016e7d27?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjJ8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-23-micro-cord-shirt",
    "name": "Micro Cord Shirt",
    "description": "Micro Cord Shirt designed for youth and young adults who want versatile smart-casual style.",
    "price": 153,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1771450582652-c4c0dcebe1b2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjN8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "youth-24-running-sneaker-jogger",
    "name": "Running Sneaker Jogger",
    "description": "Running Sneaker Jogger designed for youth and young adults who want versatile smart-casual style.",
    "price": 182,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1745240261519-0b988d54d098?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjR8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-25-double-cloth-overshirt",
    "name": "Double Cloth Overshirt",
    "description": "Double Cloth Overshirt designed for youth and young adults who want versatile smart-casual style.",
    "price": 169,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1664697380268-6871d68c8358?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjV8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-26-silk-blend-camp-collar",
    "name": "Silk Blend Camp Collar",
    "description": "Silk Blend Camp Collar designed for youth and young adults who want versatile smart-casual style.",
    "price": 154,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1770182023642-ff036ff84856?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjZ8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-27-raw-hem-straight-jean",
    "name": "Raw Hem Straight Jean",
    "description": "Raw Hem Straight Jean designed for youth and young adults who want versatile smart-casual style.",
    "price": 182,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1762073800992-618c7cfc2849?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjd8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-28-melton-varsity-stripe-coat",
    "name": "Melton Varsity Stripe Coat",
    "description": "Melton Varsity Stripe Coat designed for youth and young adults who want versatile smart-casual style.",
    "price": 200,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1762833069613-c414a893dd1a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjh8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-29-tech-wool-trouser",
    "name": "Tech Wool Trouser",
    "description": "Tech Wool Trouser designed for youth and young adults who want versatile smart-casual style.",
    "price": 179,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1692574097489-ebfb1409ed8e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjl8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-30-basket-weave-sweater",
    "name": "Basket Weave Sweater",
    "description": "Basket Weave Sweater designed for youth and young adults who want versatile smart-casual style.",
    "price": 177,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1777293877001-3309eae6ae80?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzB8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-31-minimal-slip-dress-layer-kit",
    "name": "Minimal Slip Dress Layer Kit",
    "description": "Minimal Slip Dress Layer Kit designed for youth and young adults who want versatile smart-casual style.",
    "price": 210,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1761555687854-1ae2de2109d2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzF8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-32-relaxed-suit-vest-three-piece",
    "name": "Relaxed Suit Vest Three Piece",
    "description": "Relaxed Suit Vest Three Piece designed for youth and young adults who want versatile smart-casual style.",
    "price": 214,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760509370927-7beae265ea17?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzJ8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-33-contrast-collar-dress-shirt",
    "name": "Contrast Collar Dress Shirt",
    "description": "Contrast Collar Dress Shirt designed for youth and young adults who want versatile smart-casual style.",
    "price": 191,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1664464229973-dca5390b66f7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzN8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-34-painter-pant-white-denim",
    "name": "Painter Pant White Denim",
    "description": "Painter Pant White Denim designed for youth and young adults who want versatile smart-casual style.",
    "price": 203,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1774413768774-a499f1bd8e32?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzR8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "youth-35-hybrid-down-shirt-jacket",
    "name": "Hybrid Down Shirt Jacket",
    "description": "Hybrid Down Shirt Jacket designed for youth and young adults who want versatile smart-casual style.",
    "price": 234,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1770182022177-5f35542503ca?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzV8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-36-compact-packable-poncho",
    "name": "Compact Packable Poncho",
    "description": "Compact Packable Poncho designed for youth and young adults who want versatile smart-casual style.",
    "price": 225,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760551732432-d7baf6d54054?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzZ8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-37-ring-spin-tee-trio",
    "name": "Ring Spin Tee Trio",
    "description": "Ring Spin Tee Trio designed for youth and young adults who want versatile smart-casual style.",
    "price": 207,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1687186563221-77814dea0521?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzd8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-38-asymmetric-hem-skirt",
    "name": "Asymmetric Hem Skirt",
    "description": "Asymmetric Hem Skirt designed for youth and young adults who want versatile smart-casual style.",
    "price": 232,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1774514440667-f87b8b916ed9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzh8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-39-bonded-fleece-jacket",
    "name": "Bonded Fleece Jacket",
    "description": "Bonded Fleece Jacket designed for youth and young adults who want versatile smart-casual style.",
    "price": 254,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760692558250-09303b4df7fe?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzl8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-40-relaxed-corduroy-suit-pant",
    "name": "Relaxed Corduroy Suit Pant",
    "description": "Relaxed Corduroy Suit Pant designed for youth and young adults who want versatile smart-casual style.",
    "price": 235,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1762343948068-25d9ec15eafd?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDB8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc4fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-41-trail-hybrid-sneaker-boot-sock-pack",
    "name": "Trail Hybrid Sneaker Boot Sock Pack",
    "description": "Trail Hybrid Sneaker Boot Sock Pack designed for youth and young adults who want versatile smart-casual style.",
    "price": 228,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1687186563248-a3c1dc4c80be?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDF8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-42-microcheck-suit-jacket",
    "name": "Microcheck Suit Jacket",
    "description": "Microcheck Suit Jacket designed for youth and young adults who want versatile smart-casual style.",
    "price": 261,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760201029654-a2c8a6893650?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDJ8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-43-soft-shoulder-overcoat",
    "name": "Soft Shoulder Overcoat",
    "description": "Soft Shoulder Overcoat designed for youth and young adults who want versatile smart-casual style.",
    "price": 269,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1750857740162-26416fd298ed?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDN8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-44-garment-bag-travel-blazer",
    "name": "Garment Bag Travel Blazer",
    "description": "Garment Bag Travel Blazer designed for youth and young adults who want versatile smart-casual style.",
    "price": 246,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1758274252285-967c94a85eb0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDR8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-45-stripe-rugby-crewneck",
    "name": "Stripe Rugby Crewneck",
    "description": "Stripe Rugby Crewneck designed for youth and young adults who want versatile smart-casual style.",
    "price": 254,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1669704098793-3f29090d2158?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDV8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "youth-46-crop-tailored-trouser",
    "name": "Crop Tailored Trouser",
    "description": "Crop Tailored Trouser designed for youth and young adults who want versatile smart-casual style.",
    "price": 287,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1773614784597-cdc0a981a0a0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDZ8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-47-tech-stretch-vest-suit",
    "name": "Tech Stretch Vest Suit",
    "description": "Tech Stretch Vest Suit designed for youth and young adults who want versatile smart-casual style.",
    "price": 281,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1776442240241-c45af6ccc351?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDd8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-48-minimal-slip-on-sneaker-tee-kit",
    "name": "Minimal Slip On Sneaker Tee Kit",
    "description": "Minimal Slip On Sneaker Tee Kit designed for youth and young adults who want versatile smart-casual style.",
    "price": 261,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1760551734031-f1a0434f1a16?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDh8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-49-heritage-flannel-lined-jean",
    "name": "Heritage Flannel Lined Jean",
    "description": "Heritage Flannel Lined Jean designed for youth and young adults who want versatile smart-casual style.",
    "price": 283,
    "category": "youth",
    "image_url": "https://plus.unsplash.com/premium_photo-1664461662766-63945de1da64?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDl8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "youth-50-studio-beanie-rib-knit-set",
    "name": "Studio Beanie Rib Knit Set",
    "description": "Studio Beanie Rib Knit Set designed for youth and young adults who want versatile smart-casual style.",
    "price": 289,
    "category": "youth",
    "image_url": "https://images.unsplash.com/photo-1764532140242-9be85f61a417?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NTB8fHlvdW5nJTIwYWR1bHQlMjBvdXRmaXQlMjBzdHJlZXR8ZW58MHx8fHwxNzc3OTU4MDc5fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-01-executive-wool-suit",
    "name": "Executive Wool Suit",
    "description": "Executive Wool Suit designed for adults who want polished wardrobe staples.",
    "price": 49,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1690038783969-8ef5d2c7c211?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "adult-02-italian-spread-collar-shirt",
    "name": "Italian Spread Collar Shirt",
    "description": "Italian Spread Collar Shirt designed for adults who want polished wardrobe staples.",
    "price": 79,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1764698072685-f01c10bd2dca?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-03-cashmere-crewneck-sweater",
    "name": "Cashmere Crewneck Sweater",
    "description": "Cashmere Crewneck Sweater designed for adults who want polished wardrobe staples.",
    "price": 55,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1763750581767-b367bcd6c117?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-04-double-breasted-peacoat",
    "name": "Double Breasted Peacoat",
    "description": "Double Breasted Peacoat designed for adults who want polished wardrobe staples.",
    "price": 49,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1764698072732-ea0230fc5d8e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-05-selvedge-slim-jean",
    "name": "Selvedge Slim Jean",
    "description": "Selvedge Slim Jean designed for adults who want polished wardrobe staples.",
    "price": 85,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1769290472604-719ad4aa520d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NXx8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-06-silk-knit-tie-combo-shirt",
    "name": "Silk Knit Tie Combo Shirt",
    "description": "Silk Knit Tie Combo Shirt designed for adults who want polished wardrobe staples.",
    "price": 99,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1764698072926-8d3bd4908cdc?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Nnx8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-07-performance-travel-blazer",
    "name": "Performance Travel Blazer",
    "description": "Performance Travel Blazer designed for adults who want polished wardrobe staples.",
    "price": 69,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1760245773960-200dbe893696?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8N3x8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-08-monk-strap-dress-shoe-sock-kit",
    "name": "Monk Strap Dress Shoe Sock Kit",
    "description": "Monk Strap Dress Shoe Sock Kit designed for adults who want polished wardrobe staples.",
    "price": 77,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1764698072603-2dd6f166513e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OHx8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-09-heritage-tweed-jacket",
    "name": "Heritage Tweed Jacket",
    "description": "Heritage Tweed Jacket designed for adults who want polished wardrobe staples.",
    "price": 119,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1664391776081-9ca987930d28?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OXx8bWVuc3dlYXIlMjBvdXRmaXQlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Nzc5NTgwOTR8MA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-10-oxford-button-down-bundle",
    "name": "Oxford Button Down Bundle",
    "description": "Oxford Button Down Bundle designed for adults who want polished wardrobe staples.",
    "price": 114,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1772757844633-0f1e20b8a199?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTB8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-11-merino-half-zip-sweater",
    "name": "Merino Half Zip Sweater",
    "description": "Merino Half Zip Sweater designed for adults who want polished wardrobe staples.",
    "price": 87,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1764698072833-dd137d82bbba?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTF8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-12-wide-leg-pleated-trouser",
    "name": "Wide Leg Pleated Trouser",
    "description": "Wide Leg Pleated Trouser designed for adults who want polished wardrobe staples.",
    "price": 113,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1761637316697-c7f4e4d7b49f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTJ8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "adult-13-minimal-sheath-dress",
    "name": "Minimal Sheath Dress",
    "description": "Minimal Sheath Dress designed for adults who want polished wardrobe staples.",
    "price": 146,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1761800012370-029599a1478f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTN8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-14-leather-chelsea-boot-sock-pack",
    "name": "Leather Chelsea Boot Sock Pack",
    "description": "Leather Chelsea Boot Sock Pack designed for adults who want polished wardrobe staples.",
    "price": 126,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1764698072828-b657303eb720?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTR8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-15-down-parka-with-fur-trim",
    "name": "Down Parka with Fur Trim",
    "description": "Down Parka with Fur Trim designed for adults who want polished wardrobe staples.",
    "price": 111,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1764698072678-3f40687a0875?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTV8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-16-poplin-pajama-shirt-dress",
    "name": "Poplin Pajama Shirt Dress",
    "description": "Poplin Pajama Shirt Dress designed for adults who want polished wardrobe staples.",
    "price": 149,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1764698072654-b8c360ff480e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTZ8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-17-handkerchief-linen-suit",
    "name": "Handkerchief Linen Suit",
    "description": "Handkerchief Linen Suit designed for adults who want polished wardrobe staples.",
    "price": 168,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1727942419436-43b28b3049ca?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTd8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-18-cable-knit-shawl-cardigan",
    "name": "Cable Knit Shawl Cardigan",
    "description": "Cable Knit Shawl Cardigan designed for adults who want polished wardrobe staples.",
    "price": 139,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1776007087028-77668b485e2b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTh8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-19-silk-shell-camisole-twin-pack",
    "name": "Silk Shell Camisole Twin Pack",
    "description": "Silk Shell Camisole Twin Pack designed for adults who want polished wardrobe staples.",
    "price": 142,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1760337914407-08de3d92f102?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTl8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-20-relaxed-fit-chore-coat",
    "name": "Relaxed Fit Chore Coat",
    "description": "Relaxed Fit Chore Coat designed for adults who want polished wardrobe staples.",
    "price": 184,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1723538494462-23f317794d7b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjB8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-21-tech-stretch-five-pocket-pant",
    "name": "Tech Stretch Five Pocket Pant",
    "description": "Tech Stretch Five Pocket Pant designed for adults who want polished wardrobe staples.",
    "price": 184,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1708274149485-709b06b35ecd?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjF8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-22-evening-shawl-lapel-tuxedo-jacket",
    "name": "Evening Shawl Lapel Tuxedo Jacket",
    "description": "Evening Shawl Lapel Tuxedo Jacket designed for adults who want polished wardrobe staples.",
    "price": 156,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1612373198398-db706d67de84?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjJ8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-23-cashmere-wrap-coat",
    "name": "Cashmere Wrap Coat",
    "description": "Cashmere Wrap Coat designed for adults who want polished wardrobe staples.",
    "price": 177,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1709004915865-38bc70f4cb78?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjN8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "adult-24-micro-herringbone-suit-vest",
    "name": "Micro Herringbone Suit Vest",
    "description": "Micro Herringbone Suit Vest designed for adults who want polished wardrobe staples.",
    "price": 213,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1625720388874-c02b13df4515?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjR8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-25-garment-dyed-field-jacket",
    "name": "Garment Dyed Field Jacket",
    "description": "Garment Dyed Field Jacket designed for adults who want polished wardrobe staples.",
    "price": 197,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1695844419078-aff5531c2e54?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjV8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-26-stretch-poplin-dress-shirt",
    "name": "Stretch Poplin Dress Shirt",
    "description": "Stretch Poplin Dress Shirt designed for adults who want polished wardrobe staples.",
    "price": 178,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1674383253646-7a54fe8403aa?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjZ8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-27-relaxed-alpaca-crew",
    "name": "Relaxed Alpaca Crew",
    "description": "Relaxed Alpaca Crew designed for adults who want polished wardrobe staples.",
    "price": 213,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1774813958486-4c180dcda729?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjd8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-28-relaxed-tailored-short",
    "name": "Relaxed Tailored Short",
    "description": "Relaxed Tailored Short designed for adults who want polished wardrobe staples.",
    "price": 237,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1637279621018-3c715ca50fc8?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjh8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-29-heritage-denim-trucker-jacket",
    "name": "Heritage Denim Trucker Jacket",
    "description": "Heritage Denim Trucker Jacket designed for adults who want polished wardrobe staples.",
    "price": 209,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1727942418332-d71398a73db8?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mjl8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-30-minimal-shift-dress",
    "name": "Minimal Shift Dress",
    "description": "Minimal Shift Dress designed for adults who want polished wardrobe staples.",
    "price": 207,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1547389617-f45168cce9f4?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzB8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-31-merino-rollneck-sweater",
    "name": "Merino Rollneck Sweater",
    "description": "Merino Rollneck Sweater designed for adults who want polished wardrobe staples.",
    "price": 249,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1625728273965-72b271dcc6b3?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzF8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-32-bonded-leather-sneaker-care-kit-bundle",
    "name": "Bonded Leather Sneaker Care Kit Bundle",
    "description": "Bonded Leather Sneaker Care Kit Bundle designed for adults who want polished wardrobe staples.",
    "price": 254,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1715622053361-4baf5ad2c51a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzJ8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-33-soft-structure-topcoat",
    "name": "Soft Structure Topcoat",
    "description": "Soft Structure Topcoat designed for adults who want polished wardrobe staples.",
    "price": 225,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1708274138198-b6c96bc5cd5e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzN8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-34-silk-blend-evening-skirt",
    "name": "Silk Blend Evening Skirt",
    "description": "Silk Blend Evening Skirt designed for adults who want polished wardrobe staples.",
    "price": 241,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1767654210120-8809956eb4ac?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzR8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "adult-35-relaxed-fit-gurkha-trouser",
    "name": "Relaxed Fit Gurkha Trouser",
    "description": "Relaxed Fit Gurkha Trouser designed for adults who want polished wardrobe staples.",
    "price": 280,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1710340459606-143b6c35cd0f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzV8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-36-performance-polo-trio",
    "name": "Performance Polo Trio",
    "description": "Performance Polo Trio designed for adults who want polished wardrobe staples.",
    "price": 268,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1707302923535-c55ed1242202?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzZ8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-37-heritage-fair-isle-sweater",
    "name": "Heritage Fair Isle Sweater",
    "description": "Heritage Fair Isle Sweater designed for adults who want polished wardrobe staples.",
    "price": 245,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1708274140680-11c9e42dcac9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzd8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-38-tailored-culotte-pant",
    "name": "Tailored Culotte Pant",
    "description": "Tailored Culotte Pant designed for adults who want polished wardrobe staples.",
    "price": 277,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1666979564523-7a4cc1f9f1d0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzh8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-39-minimal-trench-dress",
    "name": "Minimal Trench Dress",
    "description": "Minimal Trench Dress designed for adults who want polished wardrobe staples.",
    "price": 305,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1614252367687-9d1e45da435e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mzl8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-40-cashmere-blend-stadium-coat",
    "name": "Cashmere Blend Stadium Coat",
    "description": "Cashmere Blend Stadium Coat designed for adults who want polished wardrobe staples.",
    "price": 280,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1614252367982-2afe9ad4acfe?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDB8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk1fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-41-garment-dyed-linen-shirt",
    "name": "Garment Dyed Linen Shirt",
    "description": "Garment Dyed Linen Shirt designed for adults who want polished wardrobe staples.",
    "price": 272,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1727942420153-8573424d2a83?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDF8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-42-modern-kiltskirt-hybrid",
    "name": "Modern Kiltskirt Hybrid",
    "description": "Modern Kiltskirt Hybrid designed for adults who want polished wardrobe staples.",
    "price": 313,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1710340459313-b8753e8f3d07?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDJ8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-43-stretch-wool-dress-pant",
    "name": "Stretch Wool Dress Pant",
    "description": "Stretch Wool Dress Pant designed for adults who want polished wardrobe staples.",
    "price": 324,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1597047521791-32e57285b0d4?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDN8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-44-heritage-fisherman-sweater",
    "name": "Heritage Fisherman Sweater",
    "description": "Heritage Fisherman Sweater designed for adults who want polished wardrobe staples.",
    "price": 294,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1649712041612-021cf78bca23?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDR8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-45-silk-scarf-twin-pack-accessory-bundle",
    "name": "Silk Scarf Twin Pack Accessory Bundle",
    "description": "Silk Scarf Twin Pack Accessory Bundle designed for adults who want polished wardrobe staples.",
    "price": 305,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1727942412200-236273270e18?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDV8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": true,
    "active": true
  },
  {
    "id": "adult-46-relaxed-hooded-mac",
    "name": "Relaxed Hooded Mac",
    "description": "Relaxed Hooded Mac designed for adults who want polished wardrobe staples.",
    "price": 346,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1632387169943-3f254ead7300?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDZ8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-47-italian-flannel-suit-pant",
    "name": "Italian Flannel Suit Pant",
    "description": "Italian Flannel Suit Pant designed for adults who want polished wardrobe staples.",
    "price": 339,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1592362731325-61b23bcfab75?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDd8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-48-minimal-cocoon-coat",
    "name": "Minimal Cocoon Coat",
    "description": "Minimal Cocoon Coat designed for adults who want polished wardrobe staples.",
    "price": 313,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1744963129109-3f3fdf8d0b8d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDh8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-49-performance-insulated-vest",
    "name": "Performance Insulated Vest",
    "description": "Performance Insulated Vest designed for adults who want polished wardrobe staples.",
    "price": 341,
    "category": "adult",
    "image_url": "https://plus.unsplash.com/premium_photo-1727942416195-adb0978d49b2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NDl8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  },
  {
    "id": "adult-50-heritage-blanket-stripe-scarf-coat-set",
    "name": "Heritage Blanket Stripe Scarf Coat Set",
    "description": "Heritage Blanket Stripe Scarf Coat Set designed for adults who want polished wardrobe staples.",
    "price": 349,
    "category": "adult",
    "image_url": "https://images.unsplash.com/photo-1651749628378-526747d92fd7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NTB8fG1lbnN3ZWFyJTIwb3V0Zml0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc3OTU4MDk2fDA&ixlib=rb-4.1.0&q=80&w=900&auto=format",
    "featured": false,
    "active": true
  }
];
