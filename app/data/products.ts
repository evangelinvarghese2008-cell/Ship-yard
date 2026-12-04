const productImagePath = "/Ship-yard/products";

export interface Product {
  id: string;
  name: string;
  image: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}
export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    image: `${productImagePath}/wave-runner.svg`,
    tagline: "Running shoes for everyday use",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description: "Lightweight running shoes",
    specs: ["Knit upper", "Foam midsole", "Unisex sizing"],
  },

  {
    id: "pulse-buds",
    name: "Pulse Buds",
    image: `${productImagePath}/pulse-buds.svg`,
    tagline: "Wireless earbuds",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description: "Wireless earbuds with clean bass",
    specs: ["Noise cancellation", "8h battery", "USB-C case"],
  },
  {
    id: "smart-watch",
    name: "Smart Watch",
    image: `${productImagePath}/smart-watch.svg`,
    tagline: "Track your everyday activity",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#45b7a5",
    description: "A smart watch with useful daily features",
    specs: ["Heart rate tracking", "Touch screen", "Water resistant"],
  },

  {
    id: "mini-drone",
    name: "Mini Drone",
    image: `${productImagePath}/mini-drone.svg`,
    tagline: "Explore the world from above",
    price: 249,
    category: "Gadgets",
    emoji: "🚁",
    accent: "#e69b55",
    description: "A compact drone for recreational flying",
    specs: ["Compact design", "HD camera", "Easy controls"],
  },

  {
    id: "street-kicks",
    name: "Street Kicks",
    image: `${productImagePath}/street-kicks.svg`,
    tagline: "Comfortable everyday sneakers",
    price: 109,
    category: "Sneakers",
    emoji: "👟",
    accent: "#d97891",
    description: "Casual sneakers for everyday use",
    specs: ["Soft sole", "Lightweight", "Flexible design"],
  },

  {
    id: "boom-speaker",
    name: "Boom Speaker",
    image: `${productImagePath}/boom-speaker.svg`,
    tagline: "Portable wireless speaker",
    price: 79,
    category: "Audio",
    emoji: "🔊",
    accent: "#8b79d9",
    description: "A portable speaker with clear sound",
    specs: ["Bluetooth", "12h battery", "USB-C charging"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}