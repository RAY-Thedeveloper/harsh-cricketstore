
import { Link } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow">
      <div className="container py-3 flex items-center gap-4">
        <Link to="/" className="text-xl font-bold">CricketHub</Link>
        <div className="flex-1">
          <input
            placeholder="Search balls, bats, grips…"
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <nav className="flex items-center gap-4">
          <Link to="/cart" className="relative">
            Cart
            {items.length > 0 && (
              <span className="absolute -top-2 -right-3 text-xs bg-black text-white rounded-full px-2">
                {items.length}
              </span>
            )}
          </Link>
          {user ? (
            <>
              {user.isAdmin && <Link to="/admin">Admin</Link>}
              <button className="border px-3 py-1 rounded" onClick={() => { logout(); navigate("/"); }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup" className="border px-3 py-1 rounded">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}