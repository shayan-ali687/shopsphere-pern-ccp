import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchProduct } from "../services/api";
import { addToCart } from "../features/cart/cartSlice";
import Loading from "../components/Loading";
import { formatPrice } from "../utils/format";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchProduct(id, controller.signal)
      .then((data) => setProduct(data.product))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id]);

  if (loading) return <Loading message="Loading product details..." />;
  if (error) return <p className="error-box">{error}</p>;
  if (!product) return <p className="empty-box">Product not found.</p>;

  function handleAdd() {
    dispatch(addToCart({ product, quantity }));
    setAdded(true);
  }

  return (
    <section className="detail-card">
      <div className="detail-visual">{product.emoji}</div>
      <div>
        <p className="category">{product.category} · ⭐ {product.rating}</p>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <h2>{formatPrice(product.price)}</h2>
        <p>{product.stock > 0 ? `${product.stock} available in stock` : "Out of stock"}</p>
        <div className="quantity-row">
          <label htmlFor="quantity">Quantity</label>
          <input
            id="quantity"
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(event) =>
              setQuantity(Math.max(1, Math.min(Number(event.target.value) || 1, product.stock)))
            }
          />
          <button onClick={handleAdd} disabled={product.stock === 0}>
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
        <p><Link to="/products">← Back to Products</Link></p>
      </div>
    </section>
  );
}
