import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { formatPrice } from "../utils/format";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(timer);
  }, [added]);

  function handleAdd() {
    dispatch(addToCart({ product, quantity: 1 }));
    setAdded(true);
  }

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-visual">
        <span>{product.emoji}</span>
      </Link>
      <div className="product-body">
        <p className="category">{product.category} · ⭐ {product.rating}</p>
        <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <p className="description">{product.description}</p>
        <div className="product-footer">
          <strong>{formatPrice(product.price)}</strong>
          <span className={product.stock > 0 ? "stock" : "stock out"}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
        </div>
        <button onClick={handleAdd} disabled={product.stock === 0}>
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
