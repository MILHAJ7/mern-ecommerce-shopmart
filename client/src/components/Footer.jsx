import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* Brand */}
        <div className="footer-section">
          <h3 className="footer-logo">
            Shop<span>Zone</span>
          </h3>

          <p>
            Premium products. Timeless quality.
            <br />
            Delivered to your door.
          </p>

          <div className="social-icons">
            <a href="#"><i className="bi bi-facebook"></i></a>
            <a href="#"><i className="bi bi-instagram"></i></a>
            <a href="#"><i className="bi bi-twitter-x"></i></a>
            <a href="#"><i className="bi bi-linkedin"></i></a>
          </div>
        </div>

        {/* Shop */}
        <div className="footer-section">
          <h4>Shop</h4>

          <Link to="/products">All Products</Link>
          <Link to="/products">New Arrivals</Link>
          <Link to="/products">Sale</Link>
        </div>

        {/* Company */}
        <div className="footer-section">
          <h4>Company</h4>

          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/careers">Careers</Link>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h4>Support</h4>

          <Link to="/faq">FAQ</Link>
          <Link to="/shipping">Shipping</Link>
          <Link to="/returns">Returns</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ShopZone. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;