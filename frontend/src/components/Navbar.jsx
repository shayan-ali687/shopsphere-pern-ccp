import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/cartSlice";

export default function Navbar() {
  const cartCount = useSelector(selectCartCount);
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">🛍️ ShopSphere</NavLink>
      <nav>
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/products" className={linkClass}>Products</NavLink>
        <NavLink to="/cart" className={linkClass}>
          Cart <span className="cart-badge">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}
