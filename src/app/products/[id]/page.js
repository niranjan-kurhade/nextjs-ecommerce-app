"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "../../CartContext";

function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const { updateCartCount } = useCart();
useEffect(() => {
  if (!id) return;
  const numId = Number(id);
  fetch("http://localhost:3000/products")
    .then((res) => res.json())
    .then((data) => {
      const found = data.find((p) => p.id === numId);
      if (!found) {
        setProduct(null);
      } else {
        setProduct(found);
      }
      setLoading(false);
    })
    .catch((err) => {
      console.error("Error fetching products:", err);
      setProduct(null);
      setLoading(false);
    });
}, [id]);

  const handleAddToCart = async () => {
    setAdding(true);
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
    updateCartCount();
    setAdding(false);
    router.push("/cart");
  };

  if (loading) {
    return <div className="text-center py-10">Loading product...</div>;
  }

  if (!product || !product.id) {
    return <div className="text-center py-10 text-red-500">Product not found.</div>;
  }

  return (
    <section className="max-w-xl mx-auto p-6 bg-white rounded shadow">
      <img
        src={product.image}
        alt={product.name}
        className="w-48 h-48 object-contain mx-auto mb-6"
      />
      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-600 mb-2">Category: {product.category}</p>
      <p className="text-lg mb-2">Price: ₹{product.price}</p>
      <p className="text-sm text-gray-500 mb-4">Rating: {product.rating}</p>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        onClick={handleAddToCart}
        disabled={adding}
      >
        {adding ? "Adding..." : "Add to Cart"}
      </button>
    </section>
  );
}

export default ProductPage;