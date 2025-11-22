import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <div>
      {/* Winter Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg p-8 text-center">
        <h1 className="text-3xl md:text-5xl font-bold">Winter Collection 2025</h1>
        <p className="mt-2">Stay warm. Stay stylish.</p>

        <Link to="/products" className="mt-4 inline-block bg-white text-blue-600 px-4 py-2 rounded">
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <h2 className="text-2xl font-bold mt-10 mb-4">Featured Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
