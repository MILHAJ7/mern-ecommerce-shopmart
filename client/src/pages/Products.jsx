import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("All");

 useEffect(() => {
  getProducts();
}, [keyword, category]);

  const getProducts = async () => {
    try {
    const res = await api.get(
  `/products?keyword=${keyword}&category=${category}`
    );
      setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <motion.div
      className="container mt-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="mb-4 text-center">All Products</h1>

      {/* Search Box */}
      {/* Search Box */}
<div className="mb-4">
  <input
    type="text"
    className="form-control"
    placeholder="🔍 Search products..."
    value={keyword}
    onChange={(e) => setKeyword(e.target.value)}
  />
</div>

{/* Category Filter */}
<div className="mb-4">
  <select
    className="form-select"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="All">All Categories</option>
    <option value="Mobile">Mobile</option>
    <option value="Laptop">Laptop</option>
    <option value="Watch">Watch</option>
    <option value="Shoes">Shoes</option>
    <option value="Fashion">Fashion</option>
  </select>
</div>

      {/* Product Grid */}
      <div className="row">
        {products.length > 0 ? (
          products.map((product, index) => (
            <div
              key={product._id}
              className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4"
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            </div>
          ))
        ) : (
          <div className="text-center mt-5">
            <h4>No Products Found 😔</h4>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default Products;