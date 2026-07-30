import "./Home.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  return (
    <motion.div
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* HERO */}
      <div className="hero">
        <motion.div
          className="hero-content"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Welcome to ShopZone 🛍️</h1>
          <p>Best deals on electronics, fashion & more</p>

          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Shop Now
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* FEATURES */}
      <div className="features">
        {["🚚 Free Delivery", "💳 Secure Payment", "🔄 Easy Returns"].map(
          (item, index) => (
            <motion.div
              key={index}
              className="feature-box"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              {item}
            </motion.div>
          )
        )}
      </div>

      {/* CTA */}
      <motion.div
        className="cta"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Start Shopping Now</h2>

        <Link to="/products">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Browse Products
          </motion.button>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default Home;