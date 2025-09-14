"use client";
import Link from "next/link";
import "./globals.css";
import { CartProvider, useCart } from "./CartContext";


function Navbar() {
  const { cartCount } = useCart();
  return (
    <nav className="flex justify-between items-center bg-gray-900 text-white px-8 py-4 sticky top-0 z-50">
      <span className="font-bold text-2xl">E-Commerce</span>
      <div className="flex space-x-8">
        <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
        <Link href="/products" className="hover:text-yellow-400 transition">Products</Link>
        <Link href="/cart" className="hover:text-yellow-400 transition relative">
          Cart
        </Link>
      </div>
    </nav>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <CartProvider>
          <Navbar />
          <div className="flex min-h-[80vh]">
            <aside className="w-56 bg-white border-r border-gray-200 p-6 hidden md:block">
                  <Link href="/" className="flex items-center gap-2 hover:text-blue-600 transition">
                    🏠 Home
                  </Link>
                  <Link href="/products" className="flex items-center gap-2 hover:text-blue-600 transition">
                    🛍️ Products
                  </Link>
                  <Link href="/cart" className="flex items-center gap-2 hover:text-blue-600 transition">
                    🛒 Cart
                  </Link>
            </aside>
            <main className="flex-1 p-6">{children}</main>
          </div>
          <footer className="bg-gray-900 text-white text-center py-4 mt-8">
            <p>© 2025 E-Commerce App. All rights reserved.</p>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}