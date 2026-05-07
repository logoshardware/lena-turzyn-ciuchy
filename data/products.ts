export type Product = {
  id: number;
  sku: string;
  slug: string;

  name: string;
  category: "Men" | "Women" | "Accessories" | "Footwear";
  subcategory: string;

  price: number;
  rating: number;
  reviews: number;

  sizes: string[];
  colors: string[];

  brand: string;
  image: string;

  description: string;
  material: string;
  fit?: string;
  care?: string;

  features: string[];

  isNew?: boolean;
  isBestSeller?: boolean;
};

export const products: Product[] = [
  // =========================
  // MEN
  // =========================
  {
    id: 1,
    sku: "MEN-TSH-0001",
    slug: "classic-white-t-shirt",
    name: "Classic White T-Shirt",
    category: "Men",
    subcategory: "Tops",
    price: 29.99,
    rating: 4.5,
    reviews: 120,
    sizes: ["S", "M", "L", "XL"],
    colors: ["White"],
    brand: "NuroWear",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    description: "Premium everyday cotton t-shirt with a clean minimalist fit.",
    material: "100% Organic Cotton",
    fit: "Regular Fit",
    care: "Machine wash cold",
    features: ["Breathable fabric", "Soft touch", "Durable stitching"],
    isBestSeller: true,
  },
  {
    id: 2,
    sku: "MEN-HDY-0002",
    slug: "oversized-black-hoodie",
    name: "Oversized Black Hoodie",
    category: "Men",
    subcategory: "Hoodies",
    price: 69.99,
    rating: 4.7,
    reviews: 340,
    sizes: ["M", "L", "XL"],
    colors: ["Black"],
    brand: "StreetCore",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
    description: "Heavyweight oversized hoodie built for streetwear comfort.",
    material: "Cotton Blend",
    fit: "Oversized Fit",
    care: "Cold wash only",
    features: ["Fleece lining", "Thick fabric", "Streetwear style"],
    isNew: true,
  },
  {
    id: 3,
    sku: "MEN-DNM-0003",
    slug: "slim-fit-blue-jeans",
    name: "Slim Fit Blue Jeans",
    category: "Men",
    subcategory: "Bottoms",
    price: 79.99,
    rating: 4.4,
    reviews: 210,
    sizes: ["30", "32", "34", "36"],
    colors: ["Blue"],
    brand: "UrbanDenim",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d",
    description: "Modern slim-fit jeans for everyday wear.",
    material: "Denim",
    fit: "Slim Fit",
    care: "Wash inside out",
    features: ["Stretch denim", "Comfort fit"],
  },

  // =========================
  // WOMEN
  // =========================
  {
    id: 4,
    sku: "WOM-DRS-0004",
    slug: "floral-summer-dress",
    name: "Floral Summer Dress",
    category: "Women",
    subcategory: "Dresses",
    price: 89.99,
    rating: 4.8,
    reviews: 520,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Floral"],
    brand: "Bloom",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    description: "Lightweight summer dress perfect for warm days.",
    material: "Viscose",
    fit: "Regular Fit",
    care: "Hand wash recommended",
    features: ["Light fabric", "Elegant design", "Breathable"],
    isBestSeller: true,
  },
  {
    id: 5,
    sku: "WOM-LEG-0005",
    slug: "high-waist-leggings",
    name: "High Waist Leggings",
    category: "Women",
    subcategory: "Activewear",
    price: 49.99,
    rating: 4.6,
    reviews: 410,
    sizes: ["S", "M", "L"],
    colors: ["Black"],
    brand: "FitFlex",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    description: "Performance leggings designed for gym and lifestyle.",
    material: "Spandex Blend",
    fit: "Slim Fit",
    care: "Machine wash cold",
    features: ["Stretch fit", "Squat proof"],
  },
  {
    id: 6,
    sku: "WOM-JKT-0006",
    slug: "cropped-denim-jacket",
    name: "Cropped Denim Jacket",
    category: "Women",
    subcategory: "Jackets",
    price: 119.99,
    rating: 4.7,
    reviews: 180,
    sizes: ["S", "M", "L"],
    colors: ["Blue"],
    brand: "LuxeWear",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
    description: "Premium cropped denim jacket with modern silhouette.",
    material: "Denim",
    fit: "Cropped Fit",
    care: "Cold wash",
    features: ["Stylish cut", "Premium denim"],
    isNew: true,
  },

  // =========================
  // FOOTWEAR
  // =========================
  {
    id: 7,
    sku: "FOO-SNK-0007",
    slug: "air-sneakers-x",
    name: "Air Sneakers X",
    category: "Footwear",
    subcategory: "Sneakers",
    price: 129.99,
    rating: 4.9,
    reviews: 980,
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: ["White"],
    brand: "Aero",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    description: "Ultra-light performance sneakers for everyday use.",
    material: "Mesh + Rubber",
    fit: "Athletic Fit",
    care: "Wipe clean",
    features: ["Lightweight", "Shock absorption", "Breathable"],
    isBestSeller: true,
  },
  {
    id: 8,
    sku: "FOO-RUN-0008",
    slug: "retro-runner-shoes",
    name: "Retro Runner Shoes",
    category: "Footwear",
    subcategory: "Sneakers",
    price: 99.99,
    rating: 4.3,
    reviews: 320,
    sizes: ["39", "40", "41", "42", "43"],
    colors: ["Grey"],
    brand: "RetroStep",
    image: "https://images.unsplash.com/photo-1528701800489-20be3c2ea5d6",
    description: "Vintage-inspired running sneakers.",
    material: "Suede + Mesh",
    fit: "Regular Fit",
    care: "Dry clean only",
    features: ["Retro design", "Comfort sole"],
  },

  // =========================
  // ACCESSORIES
  // =========================
  {
    id: 9,
    sku: "ACC-CAP-0009",
    slug: "minimalist-black-cap",
    name: "Minimalist Black Cap",
    category: "Accessories",
    subcategory: "Hats",
    price: 24.99,
    rating: 4.2,
    reviews: 150,
    sizes: ["One Size"],
    colors: ["Black"],
    brand: "Core",
    image: "https://images.unsplash.com/photo-1521369909029-2afed882baee",
    description: "Clean minimalist cap for everyday outfits.",
    material: "Cotton",
    fit: "Adjustable",
    care: "Hand wash",
    features: ["Adjustable strap", "Minimal design"],
  },
  {
    id: 10,
    sku: "ACC-WAL-0010",
    slug: "premium-leather-wallet",
    name: "Premium Leather Wallet",
    category: "Accessories",
    subcategory: "Wallets",
    price: 59.99,
    rating: 4.8,
    reviews: 640,
    sizes: ["One Size"],
    colors: ["Brown"],
    brand: "Luxor",
    image: "https://images.unsplash.com/photo-1601592997776-1b3f3a3f0f33",
    description: "Handcrafted leather wallet with RFID protection.",
    material: "Genuine Leather",
    fit: "Slim",
    care: "Leather conditioner recommended",
    features: ["RFID protection", "Handmade", "Durable"],
    isBestSeller: true,
  },
];