import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, selectCartItems, selectCartTotal } from "../features/cart/cartSlice";
import { createOrder } from "../services/api";
import { formatPrice } from "../utils/format";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Please fill all checkout fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await createOrder({
        customer: form,
        items: items.map((item) => ({ productId: item.id, quantity: item.quantity })),
      });
      dispatch(clearCart());
      navigate(`/order-success/${data.order.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <section className="empty-box">
        <h1>No items to checkout</h1>
        <Link className="primary-link" to="/products">Browse Products</Link>
      </section>
    );
  }

  return (
    <section className="checkout-layout">
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>Checkout</h1>
        <label>Full Name<input name="name" value={form.name} onChange={handleChange} placeholder="Muhammad Shayan Ali" /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@example.com" /></label>
        <label>Phone<input name="phone" value={form.phone} onChange={handleChange} placeholder="03xx-xxxxxxx" /></label>
        <label>Delivery Address<textarea name="address" value={form.address} onChange={handleChange} placeholder="House, street, city" rows="4" /></label>
        {error && <p className="error-box">{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting Order..." : "Submit Checkout Request"}
        </button>
      </form>

      <aside className="summary-card">
        <h2>Order Summary</h2>
        {items.map((item) => (
          <p key={item.id}>
            <span>{item.name} × {item.quantity}</span>
            <strong>{formatPrice(item.price * item.quantity)}</strong>
          </p>
        ))}
        <hr />
        <p className="grand-total"><span>Grand Total</span><strong>{formatPrice(total)}</strong></p>
      </aside>
    </section>
  );
}
