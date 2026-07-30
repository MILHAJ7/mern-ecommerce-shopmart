import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axios from "axios";
import "./ProductDetails.css";
import { useNavigate } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
 
  
const { addToCart, buyNow } = useCart();
const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const handleBuyNow = () => {
  addToCart(product);
  navigate("/checkout");
};

  useEffect(() => {
    getProduct();
  }, [id]);

  const getProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );

      setProduct(res.data.product);
    } catch (error) {
      console.log(error);
    }
  };

  if (!product) {
    return (
      <div className="loading">
        Loading Product...
      </div>
    );
  }

  return (
    <div className="details-page">

      <div className="details-card">

        <div className="details-image">

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

        <div className="details-content">

          <span className="category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <div className="rating">
            ⭐⭐⭐⭐⭐ (4.9)
          </div>

          <h2>₹{product.price}</h2>

          <p>{product.description}</p>

          <div className="stock">
            {product.stock > 0 ? (
              <span className="in-stock">
                ✔ In Stock ({product.stock})
              </span>
            ) : (
              <span className="out-stock">
                Out Of Stock
              </span>
            )}
          </div>

          <div className="buttons">

            <button
              className="cart-btn"
              onClick={() => addToCart(product)}
            >
              🛒 Add to Cart
            </button>

            <button
  className="buy-btn"
  onClick={handleBuyNow}
>
  Buy Now
</button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;