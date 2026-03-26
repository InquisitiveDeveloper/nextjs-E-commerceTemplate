import Link from "next/link";
import { ShoppingBag, Search, User, Star, ArrowRight, Truck, Shield, RefreshCw } from "lucide-react";
import { products, categories } from "@/lib/products";

const featured = products.slice(0, 6);

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
                ShopWave
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link href="/" className="text-sm font-medium text-gray-900">Home</Link>
                <Link href="/products" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Shop</Link>
                <Link href="/categories" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition">Categories</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full transition"><Search className="w-5 h-5 text-gray-600" /></button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition"><User className="w-5 h-5 text-gray-600" /></button>
              <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition">
                <ShoppingBag className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-100 text-brand-700 mb-4">
                New Collection 2024
              </span>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Discover Your{" "}
                <span className="bg-gradient-to-r from-brand-600 to-pink-500 bg-clip-text text-transparent">
                  Perfect Style
                </span>
              </h2>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Curated collections of premium products. From cutting-edge electronics to timeless fashion — find everything you love.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/products" className="inline-flex items-center gap-2 px-8 py-3.5 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition shadow-lg shadow-gray-900/20">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/categories" className="px-8 py-3.5 border-2 border-gray-200 text-gray-700 rounded-full font-semibold hover:border-gray-300 hover:bg-gray-50 transition">
                  Browse Categories
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-1.5"><Truck className="w-4 h-4" /> Free Shipping</div>
                <div className="flex items-center gap-1.5"><Shield className="w-4 h-4" /> Secure Payment</div>
                <div className="flex items-center gap-1.5"><RefreshCw className="w-4 h-4" /> Easy Returns</div>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="aspect-square bg-gradient-to-br from-brand-200 via-brand-100 to-pink-100 rounded-3xl flex items-center justify-center text-[120px] shadow-2xl shadow-brand-200/50">
                🛒
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm">✓</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">2,400+ Products</p>
                  <p className="text-xs text-gray-500">Ready to ship</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-gray-900">Shop by Category</h3>
          <Link href="/categories" className="text-sm font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div key={cat.name} className="group relative overflow-hidden rounded-2xl p-6 bg-gray-50 hover:bg-gray-100 transition-all hover:scale-[1.02] cursor-pointer">
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-5 group-hover:opacity-10 transition`} />
              <div className="relative">
                <span className="text-4xl">{cat.icon}</span>
                <h4 className="mt-3 font-semibold text-gray-900">{cat.name}</h4>
                <p className="text-sm text-gray-500">{cat.count} products</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-gray-900">Featured Products</h3>
          <Link href="/products" className="text-sm font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
              <div className="relative aspect-square bg-gray-50 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform duration-300">
                {product.image}
                {product.badge && (
                  <span className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-full ${
                    product.badge === "Sale" ? "bg-red-100 text-red-700" :
                    product.badge === "New" ? "bg-blue-100 text-blue-700" :
                    "bg-amber-100 text-amber-700"
                  }`}>
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{product.category}</p>
                <h4 className="mt-1 font-semibold text-gray-900 group-hover:text-brand-600 transition">{product.name}</h4>
                <div className="mt-2 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                  <span className="text-sm text-gray-400">({product.reviews})</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 px-8 py-12 md:px-16 md:py-16">
          <div className="relative z-10">
            <span className="text-brand-400 font-semibold text-sm uppercase tracking-wider">Limited Time Offer</span>
            <h3 className="mt-2 text-3xl md:text-4xl font-bold text-white">Get 30% Off Your First Order</h3>
            <p className="mt-3 text-gray-400 max-w-md">Sign up for our newsletter and receive an exclusive discount code.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md">
              <input type="email" placeholder="Enter your email" className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
              <button className="px-6 py-3 bg-brand-600 text-white rounded-full font-semibold hover:bg-brand-500 transition whitespace-nowrap">
                Get Code
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 text-[200px] opacity-10 leading-none select-none">🎁</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/products" className="hover:text-gray-900 transition">All Products</Link></li>
                <li><Link href="/categories" className="hover:text-gray-900 transition">Categories</Link></li>
                <li><Link href="/products" className="hover:text-gray-900 transition">New Arrivals</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="#" className="hover:text-gray-900 transition">About Us</Link></li>
                <li><Link href="#" className="hover:text-gray-900 transition">Blog</Link></li>
                <li><Link href="#" className="hover:text-gray-900 transition">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="#" className="hover:text-gray-900 transition">Help Center</Link></li>
                <li><Link href="#" className="hover:text-gray-900 transition">Shipping</Link></li>
                <li><Link href="#" className="hover:text-gray-900 transition">Returns</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900 transition">Twitter</a></li>
                <li><a href="#" className="hover:text-gray-900 transition">Instagram</a></li>
                <li><a href="#" className="hover:text-gray-900 transition">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
            <p>&copy; 2024 ShopWave. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
