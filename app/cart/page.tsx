"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { products } from "@/lib/products";

const cartItems = [
  { product: products[0], quantity: 1 },
  { product: products[1], quantity: 2 },
  { product: products[2], quantity: 1 },
];

export default function CartPage() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">ShopWave</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/products" className="text-gray-400 hover:text-gray-600 transition"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <span className="text-gray-500">({cartItems.length} items)</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex gap-6 p-6 bg-gray-50 rounded-2xl">
                <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center text-4xl shrink-0">
                  {item.product.image}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
                      <p className="text-sm text-gray-500">{item.product.category}</p>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center border border-gray-200 rounded-full bg-white">
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-l-full"><Minus className="w-3 h-3" /></button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-r-full"><Plus className="w-3 h-3" /></button>
                    </div>
                    <span className="text-lg font-bold text-gray-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-2xl p-8 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span className="font-medium">${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span className="font-medium text-green-600">Free</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Tax</span><span className="font-medium">${tax.toFixed(2)}</span></div>
                <div className="border-t border-gray-200 pt-4 flex justify-between">
                  <span className="text-base font-bold text-gray-900">Total</span>
                  <span className="text-base font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
              <button className="mt-6 w-full flex items-center justify-center gap-2 py-4 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition shadow-lg">
                <ShoppingBag className="w-5 h-5" /> Proceed to Checkout
              </button>
              <Link href="/products" className="mt-4 w-full flex items-center justify-center gap-2 py-3 text-sm text-gray-600 hover:text-gray-900 transition">
                <ArrowLeft className="w-4 h-4" /> Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
