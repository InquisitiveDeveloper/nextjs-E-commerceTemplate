import Link from "next/link";
import { Star, ShoppingBag, Heart, ArrowLeft, Minus, Plus } from "lucide-react";
import { products } from "@/lib/products";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === parseInt(id));
  if (!product) return notFound();

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">ShopWave</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-gray-700 transition">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-gray-700 transition">Products</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>

        {/* Product Detail */}
        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square bg-gray-50 rounded-3xl flex items-center justify-center text-[120px]">
            {product.image}
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium text-brand-600 uppercase tracking-wider">{product.category}</p>
            <h1 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">{product.name}</h1>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="px-2 py-1 bg-red-100 text-red-700 text-sm font-bold rounded-full">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>
            <p className="mt-6 text-gray-600 leading-relaxed">{product.description}</p>

            {/* Quantity */}
            <div className="mt-8 flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Quantity</span>
              <div className="flex items-center border border-gray-200 rounded-full">
                <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-l-full transition">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-semibold">1</span>
                <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-r-full transition">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex items-center gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition shadow-lg">
                <ShoppingBag className="w-5 h-5" /> Add to Cart
              </button>
              <button className="w-14 h-14 border-2 border-gray-200 rounded-full flex items-center justify-center hover:border-red-300 hover:bg-red-50 transition">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.id} href={`/products/${p.id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                  <div className="aspect-square bg-gray-50 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">{p.image}</div>
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 group-hover:text-brand-600 transition">{p.name}</h4>
                    <p className="mt-1 text-lg font-bold text-gray-900">${p.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
