import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts({ sort: "featured" }, controller.signal)
      .then((data) => setProducts(data.products.slice(0, 4)))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">PERN Stack E-Commerce CCP</p>
          <h1>Shop smarter with ShopSphere</h1>
          <p>Browse products from PostgreSQL, filter them instantly, manage your cart with Redux Toolkit and submit a checkout request to Express.</p>
          <Link className="primary-link" to="/products">Browse Products</Link>
        </div>
        <div className="hero-icon">🛒</div>
      </section>

      <section>
        <div className="section-heading">
          <h2>Featured Products</h2>
          <Link to="/products">View all →</Link>
        </div>
        {loading && <Loading message="Loading featured products..." />}
        {error && <p className="error-box">{error}</p>}
        {!loading && !error && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
