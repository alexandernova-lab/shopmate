import { useContext, useState } from "react";
import { Close, Menu } from "@mui/icons-material";
import AuthContext from "../context/AuthContext.jsx";
import { Link, useNavigate } from "react-router";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { Badge, IconButton } from "@mui/material";
import { logoutUser } from "../api/authApi.js";

export default function Navbar() {
  // Auth Context
  const { user, dispatch } = useContext(AuthContext);

  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);

  // Cart Count
  const [cartCount, setCartCount] = useState(0);

  //   Handle Logout

  const handleLogout = async () => {
    await logoutUser();

    // Clear user in localhost
    dispatch({
      type: "LOGOUT",
    });

    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <a href="/" className="text-lg font-semibold tracking-tight text-text">
          ShopMate
        </a>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          <Link to={"/"} className="text-text font-medium transition-colors">
            Products
          </Link>
          <Link
            to={"/my-order"}
            className="text-muted hover:text-text transition-colors"
          >
            Order
          </Link>
          <a
            href="/contact"
            className="text-muted hover:text-text transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Right: Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {!user && (
            <>
              <a
                href="/register"
                className="px-4 py-2 text-sm font-medium text-text border border-border rounded-[var(--radius-base)] hover:bg-surface transition-colors"
              >
                Register
              </a>
              <a
                href="/login"
                className="px-4 py-2 text-sm font-medium bg-accent hover:bg-accent-hover text-on-accent rounded-[var(--radius-base)] transition-colors"
              >
                Login
              </a>
            </>
          )}
          {user && (
            <>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium bg-accent hover:bg-accent-hover text-on-accent rounded-[var(--radius-base)] transition-colors"
              >
                Logout
              </button>
              <IconButton LinkComponent={Link} to="/cart" color="inherit">
                <Badge badgeContent={cartCount} color="primary">
                  <ShoppingCartOutlinedIcon />
                </Badge>
              </IconButton>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-muted hover:text-text p-1.5"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <Close fontSize="small" /> : <Menu fontSize="small" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-border px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2 text-sm">
            <a href="/products" className="text-text font-medium py-1">
              Products
            </a>
            <a href="/about" className="text-muted hover:text-text py-1">
              About
            </a>
            <a href="/contact" className="text-muted hover:text-text py-1">
              Contact
            </a>
          </div>

          <div className="pt-2 border-t border-border flex items-center gap-3">
            <a
              href="/register"
              className="flex-1 text-center py-2 text-sm font-medium text-text border border-border rounded-[var(--radius-base)] hover:bg-bg transition-colors"
            >
              Register
            </a>
            <a
              href="/login"
              className="flex-1 text-center py-2 text-sm font-medium bg-accent hover:bg-accent-hover text-on-accent rounded-[var(--radius-base)] transition-colors"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
