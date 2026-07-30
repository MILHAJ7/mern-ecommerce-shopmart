import { motion } from "framer-motion";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="container hero-container">

        <motion.div
          className="hero-content"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-tag">
            🔥 New Season Collection
          </span>

          <h1>
            Discover Premium
            <span> Shopping Experience</span>
          </h1>

          <p>
            Shop the latest gadgets, fashion, accessories and more
            with amazing offers.
          </p>

          <div className="hero-btns">
            <button className="btn-gold">
              Shop Now
            </button>

            <button className="btn-outline">
              Explore
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
        >
          <img
            src="/hero-phone.png"
            alt="Hero"
          />
        </motion.div>

      </div>

    </section>
  );
}

export default Hero;