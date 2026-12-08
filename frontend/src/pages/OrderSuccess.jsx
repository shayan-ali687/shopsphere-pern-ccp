import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchOrder } from "../services/api";
import Loading from "../components/Loading";
import { formatPrice } from "../utils/format";

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetchOrder(id, controller.signal)
      .then((data) => setOrder(data.order))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id]);

  if (loading) return <Loading message="Loading order confirmation..." />;
  if (error) return <p className="error-box">{error}</p>;

  return (
    <section className="success-card">
      <div className="success-icon">✅</div>
      <h1>Order Submitted Successfully</h1>
      <p>Order ID: <strong>#{order.id}</strong></p>
      <p>Status: <strong>{order.status}</strong></p>
      <p>Customer: {order.customerName}</p>
      <div className="success-items">
        {order.items.map((item) => (
          <p key={item.productId}>
            <span>{item.name} × {item.quantity}</span>
            <strong>{formatPrice(item.itemTotal)}</strong>
          </p>
        ))}
      </div>
      <h2>Grand Total: {formatPrice(order.totalAmount)}</h2>
      <Link className="primary-link" to="/products">Continue Shopping</Link>
    </section>
  );
}
