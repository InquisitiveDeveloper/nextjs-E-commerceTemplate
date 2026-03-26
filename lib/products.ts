export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  badge: string | null;
  description: string;
}

export const products: Product[] = [
  { id: 1, name: "Minimal Leather Bag", price: 189, originalPrice: 249, rating: 4.8, reviews: 124, image: "\u{1F6CD}\uFE0F", category: "Accessories", badge: "Sale", description: "Handcrafted from premium Italian leather with minimalist design. Perfect for everyday carry." },
  { id: 2, name: "Wireless Headphones Pro", price: 299, originalPrice: null, rating: 4.9, reviews: 89, image: "\u{1F3A7}", category: "Electronics", badge: "New", description: "Active noise cancellation with 40-hour battery life. Crystal-clear audio for music lovers." },
  { id: 3, name: "Organic Cotton Tee", price: 49, originalPrice: null, rating: 4.7, reviews: 256, image: "\u{1F455}", category: "Clothing", badge: null, description: "Sustainably sourced 100% organic cotton. Comfortable fit with a modern silhouette." },
  { id: 4, name: "Smart Watch Ultra", price: 399, originalPrice: 499, rating: 4.6, reviews: 178, image: "\u231A", category: "Electronics", badge: "Sale", description: "Advanced health monitoring, GPS, and 5-day battery. Your fitness companion." },
  { id: 5, name: "Ceramic Plant Pot", price: 34, originalPrice: null, rating: 4.5, reviews: 67, image: "\u{1FAB4}", category: "Home", badge: null, description: "Hand-finished ceramic pot with drainage hole. Adds nature to any room." },
  { id: 6, name: "Running Shoes X1", price: 159, originalPrice: null, rating: 4.8, reviews: 312, image: "\u{1F45F}", category: "Footwear", badge: "Trending", description: "Lightweight with responsive cushioning. Engineered for long-distance comfort." },
  { id: 7, name: "Scented Candle Set", price: 42, originalPrice: 56, rating: 4.4, reviews: 93, image: "\u{1F56F}\uFE0F", category: "Home", badge: "Sale", description: "Set of 3 hand-poured soy candles. Lavender, vanilla, and cedar scents." },
  { id: 8, name: "Bluetooth Speaker", price: 79, originalPrice: null, rating: 4.6, reviews: 201, image: "\u{1F50A}", category: "Electronics", badge: null, description: "Portable waterproof speaker with 360-degree sound. 12-hour battery life." },
  { id: 9, name: "Yoga Mat Premium", price: 68, originalPrice: null, rating: 4.7, reviews: 145, image: "\u{1F9D8}", category: "Sports", badge: "New", description: "Extra-thick cushioning with non-slip surface. Eco-friendly natural rubber." },
  { id: 10, name: "Denim Jacket Classic", price: 129, originalPrice: 169, rating: 4.5, reviews: 87, image: "\u{1F9E5}", category: "Clothing", badge: "Sale", description: "Timeless denim jacket with modern fit. Washed for a vintage look." },
  { id: 11, name: "Travel Backpack", price: 119, originalPrice: null, rating: 4.8, reviews: 234, image: "\u{1F392}", category: "Accessories", badge: "Trending", description: "TSA-friendly laptop compartment with anti-theft design. Perfect for travelers." },
  { id: 12, name: "Coffee Maker Deluxe", price: 199, originalPrice: null, rating: 4.9, reviews: 156, image: "\u2615", category: "Home", badge: null, description: "Brew barista-quality coffee at home. Built-in grinder with 12-cup capacity." },
];

export const categories = [
  { name: "Electronics", count: 234, icon: "\u{1F4BB}", gradient: "from-blue-500 to-cyan-400" },
  { name: "Fashion", count: 567, icon: "\u{1F457}", gradient: "from-pink-500 to-rose-400" },
  { name: "Home & Living", count: 189, icon: "\u{1F3E0}", gradient: "from-amber-500 to-orange-400" },
  { name: "Sports", count: 145, icon: "\u26BD", gradient: "from-green-500 to-emerald-400" },
];
