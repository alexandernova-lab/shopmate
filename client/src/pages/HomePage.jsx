import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi.js";

import Products from "../components/Products.jsx";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        {/* Hero Section */}
        <section className="py-20 sm:py-24 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Shop Apple, made simple.
          </h1>
          <p className="text-muted text-base sm:text-lg mt-4 leading-relaxed">
            iPhone, MacBook, iPad, AirPods, Apple Watch and accessories,
            <br className="hidden sm:inline" /> all in one place.
          </p>
          <div className="mt-8">
            <a
              href="#products"
              className="inline-block bg-accent hover:bg-accent-hover text-on-accent font-medium text-sm px-6 py-3 rounded-[var(--radius-base)] transition-colors"
            >
              Explore Products
            </a>
          </div>
        </section>

        {/* Explore Our Products Section */}
        <section id="products" className="pt-4">
          <h2 className="text-xl sm:text-2xl font-semibold mb-6">
            Explore Our Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <Products key={product._id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
