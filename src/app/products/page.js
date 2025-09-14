"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = async (product) => {
    setAddingId(product.id);
    const cartRes = await fetch("http://localhost:3000/cart");
    const cart = await cartRes.json();
    const existing = cart.find((item) => item.productId === product.id);
    if (existing) {
      await fetch(`http://localhost:3000/cart/${existing.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: existing.quantity + 1 }),
      });
    } else {
      // Add new item
      await fetch("http://localhost:3000/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
          price: product.price,
        }),
      });
    }
    setAddingId(null);
    alert(`${product.name} added to cart!`);
  };

  if (loading) {
    return <div className="text-center py-10">Loading products...</div>;
  }

  return (
    <div className="flex">
      <aside className="w-56 bg-white border-r border-gray-200 p-6 hidden md:block">
        <h2 className="font-bold mb-4">Filters & Sort</h2>
        <div className="space-y-2">
          <button className="block w-full text-left px-2 py-1 rounded hover:bg-gray-100">Category</button>
          <button className="block w-full text-left px-2 py-1 rounded hover:bg-gray-100">Price</button>
          <button className="block w-full text-left px-2 py-1 rounded hover:bg-gray-100">Rating</button>
        </div>
      </aside>
      <section className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">All Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded shadow p-4 flex flex-col items-center">
              <Link href={`/products/${product.id}`} className="w-full flex flex-col items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-32 h-32 object-contain mb-4"
                />
                <h3 className="font-semibold text-lg mb-2 hover:underline">{product.name}</h3>
              </Link>
              <p className="text-gray-600 mb-1">₹{product.price}</p>
              <p className="text-sm text-gray-500 mb-2">Rating: {product.rating}</p>
              <button
                className="mt-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
                onClick={() => handleAddToCart(product)}
                disabled={addingId === product.id}
              >
                {addingId === product.id ? "Adding..." : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}