import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">

      <div className="product-image">
        <Link to={`/products/${product._id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <button
          className="quick-add"
          onClick={() => addToCart(product)}
        >
          🛒
        </button>

        <span className="discount-badge">NEW</span>
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h4 className="product-title">
          {product.name}
        </h4>

        <div className="rating">
          ⭐⭐⭐⭐⭐
        </div>

        <div className="product-price">
          <span className="price">
            ₹{product.price}
          </span>
        </div>

        <div className="product-buttons">

          <button
            className="cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <Link
            to={`/products/${product._id}`}
            className="view-btn"
          >
            View
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;