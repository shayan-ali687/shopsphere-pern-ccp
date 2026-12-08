import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
      <footer>ShopSphere · PERN Stack CCP · Muhammad Shayan Ali · BSCS 5-B</footer>
    </div>
  );
}
