import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeItem,
  selectCartItems,
  selectCartTotal,
} from "../features/cart/cartSlice";
import { formatPrice } from "../utils/format";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  if (items.length === 0) {
    return (
      <section className="empty-box">
        <h1>Your cart is empty</h1>
        <p>Add products from the catalogue to start shopping.</p>
        <Link className="primary-link" to="/products">Browse Products</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className="cart-emoji">{item.emoji}</div>
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>{item.category} · {formatPrice(item.price)} each</p>
                <div className="quantity-controls">
                  <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    disabled={item.quantity >= item.stock}
                  >+</button>
                </div>
              </div>
              <div className="cart-total">
                <strong>{formatPrice(item.price * item.quantity)}</strong>
                <button className="danger" onClick={() => dispatch(removeItem(item.id))}>
                  Remove Item
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="summary-card">
          <h2>Order Summary</h2>
          <p><span>Subtotal</span><strong>{formatPrice(total)}</strong></p>
          <p><span>Delivery</span><strong>Free</strong></p>
          <hr />
          <p className="grand-total"><span>Grand Total</span><strong>{formatPrice(total)}</strong></p>
          <Link className="primary-link full" to="/checkout">Proceed to Checkout</Link>
          <button className="danger full" onClick={() => dispatch(clearCart())}>Clear Cart</button>
        </aside>
      </div>
    </section>
  );
}
