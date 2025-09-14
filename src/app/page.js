export const revalidate = 30; 

async function getFeaturedProducts() {
  const res = await fetch("http://localhost:3000/products", { cache: "no-store" });
  const products = await res.json();
  return products.slice(0, 3);
}

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <section className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Welcome to E-Commerce!</h1>
      <div className="mb-8 bg-blue-100 rounded p-4 text-center font-semibold text-blue-700">
        Shop the latest products and deals!
      </div>
      <h2 className="text-xl font-bold mb-4">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {featured.map((product) => (
          <div key={product.id} className="bg-white rounded shadow p-4 flex flex-col items-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-32 h-32 object-contain mb-4"
            />
            <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
            <p className="text-gray-600 mb-1">₹{product.price}</p>
            <p className="text-sm text-gray-500 mb-2">Rating: {product.rating}</p>
          </div>
        ))}
      </div>
    </section>
  );
}