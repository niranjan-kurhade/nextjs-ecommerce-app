"use client";
import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:3000/cart").then((res) => {
        if (!res.ok) throw new Error("Failed to fetch cart");
        return res.json();
      }),
      fetch("http://localhost:3000/products").then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      }),
    ])
      .then(([cartData, productsData]) => {
        setCart(cartData);
        setProducts(productsData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleRemove = async (id) => {
    setRemovingId(id);
    try {
      const res = await fetch(`http://localhost:3000/cart/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to remove item");
      setCart((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
    setRemovingId(null);
  };

  const handleUpdateQuantity = async (id, newQty) => {
    if (newQty < 1) return;
    try {
      const res = await fetch(`http://localhost:3000/cart/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQty }),
      });
      if (!res.ok) throw new Error("Failed to update quantity");
      setCart((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: newQty } : item
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const getProduct = (productId) =>
    products.find((p) => p.id === productId) || {};

  if (loading) {
    return <div className="text-center py-10">Loading cart...</div>;
  }
  if (error) {
    return <div className="text-center py-10 text-red-500">{error}</div>;
  }

  return (
    <section className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      {cart.length === 0 ? (
        <div className="text-gray-500">Your cart is empty.</div>
      ) : (
        <ul className="space-y-4">
          {cart.map((item) => {
            const product = getProduct(item.productId);
            return (
              <li key={item.id} className="bg-white rounded shadow p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-contain rounded"
                  />
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-gray-500">Category: {product.category}</p>
                    <div className="flex items-center gap-2">
                      <button
                        className="bg-gray-200 px-2 rounded text-lg font-bold focus:outline-blue-500 focus:ring-2"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="px-2">{item.quantity}</span>
                      <button
                        className="bg-gray-200 px-2 rounded text-lg font-bold focus:outline-blue-500 focus:ring-2"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <p>Price: ₹{item.price}</p>
                  </div>
                </div>
                <button
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition disabled:opacity-50 focus:outline-blue-500 focus:ring-2"
                  aria-label={`Remove ${product.name} from cart`}
                  onClick={() => handleRemove(item.id)}
                  disabled={removingId === item.id}
                >
                  {removingId === item.id ? "Removing..." : "Remove"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}