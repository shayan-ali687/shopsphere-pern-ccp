import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="empty-box">
      <h1>404 - Page Not Found</h1>
      <Link className="primary-link" to="/">Go to Home</Link>
    </section>
  );
}
