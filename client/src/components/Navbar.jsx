// Navbar.jsx
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="logo">
          <Link to="/">
            Shop<span>Zone</span>
          </Link>
        </div>

        {/* Search */}
        <div className="search-box">
          <input type="text" placeholder="Search products..." />
          <button>
            <i className="bi bi-search"></i> Search
          </button>
        </div>

        {/* Desktop Links */}
        <div className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <Link to="/products" onClick={() => setMobileOpen(false)}>
            Products
          </Link>

          {user ? (
            <>
              <Link to="/cart" className="cart" onClick={() => setMobileOpen(false)}>
                🛒 Cart <span className="cart-badge">3</span>
              </Link>

              {user.role === "admin" && (
                <div className="admin-menu">
                  <span className="admin-trigger">
                    Admin <i className="bi bi-chevron-down"></i>
                  </span>
                  <div className="admin-dropdown">
                    <Link to="/add-product">Add Product</Link>
                    <Link to="/admin/dashboard">Dashboard</Link>
                    <Link to="/admin/orders">Admin Orders</Link>
                  </div>
                </div>
              )}

              {/* Profile Dropdown */}
              <div className="profile-menu" ref={dropdownRef}>
                <button
                  className="profile-trigger"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                >
                  <span className="avatar">{user.name?.[0]?.toUpperCase() || "U"}</span>
                  <i className="bi bi-chevron-down"></i>
                </button>

                {dropdownOpen && (
                  <div className="profile-dropdown">
                    <p className="profile-name">{user.name || "User"}</p>
                    <Link to="/my-orders" onClick={() => setDropdownOpen(false)}>
                      My Orders
                    </Link>
                    <Link to="/profile" onClick={() => setDropdownOpen(false)}>
                      My Profile
                    </Link>
                    <button onClick={logout} className="logout-btn">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="register-btn" onClick={() => setMobileOpen(false)}>
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setMobileOpen((prev) => !prev)}>
          <i className={`bi ${mobileOpen ? "bi-x-lg" : "bi-list"}`}></i>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;