"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ShoppingBag, ArrowLeft } from "lucide-react";
import { products } from "@/lib/products";

const allCategories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">ShopWave</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-2">
          <Link href="/" className="text-gray-400 hover:text-gray-600 transition"><ArrowLeft className="w-4 h-4" /></Link>
          <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        </div>
        <p className="text-gray-500 mb-8">{filtered.length} products found</p>

        <div className="flex flex-wrap gap-2 mb-10">
          {allCategories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === cat ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
              <div className="relative aspect-square bg-gray-50 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
                {product.image}
                {product.badge && (
                  <span className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-full ${
                    product.badge === "Sale" ? "bg-red-100 text-red-700" :
                    product.badge === "New" ? "bg-blue-100 text-blue-700" :
                    "bg-amber-100 text-amber-700"
                  }`}>{product.badge}</span>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{product.category}</p>
                <h4 className="mt-1 font-semibold text-gray-900 group-hover:text-brand-600 transition">{product.name}</h4>
                <div className="mt-2 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                  <span className="text-sm text-gray-400">({product.reviews})</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900">${product.price}</span>
                    {product.originalPrice && <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>}
                  </div>
                  <div className="w-8 h-8 bg-brand-50 rounded-full flex items-center justify-center group-hover:bg-brand-100 transition">
                    <ShoppingBag className="w-4 h-4 text-brand-600" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
