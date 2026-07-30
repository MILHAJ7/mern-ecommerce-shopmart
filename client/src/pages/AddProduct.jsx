import { useState } from "react";
import api from "../services/api";
import "./AddProduct.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      const file = e.target.files[0];

      setForm({
        ...form,
        image: file,
      });

      if (file) {
        setPreview(URL.createObjectURL(file));
      }

      return;
    }

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("category", form.category);
      formData.append("stock", form.stock);
      formData.append("image", form.image);

    const token = localStorage.getItem("token");

await api.post("/products", formData, {
  headers: {
    "Content-Type": "multipart/form-data",
    Authorization: `Bearer ${token}`,
  },
});

      toast.success("🎉 Product Added Successfully!");

      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        image: null,
      });

      setPreview(null);

    } catch (error) {
      console.log(error);
      toast.error("❌ Failed to Add Product");
    }

    setLoading(false);
  };

  return (
    <div className="ap-wrapper">

      <ToastContainer position="top-right" autoClose={2500} />

      <div className="ap-card">

        <div className="ap-header">
          <h2>Add New Product</h2>
          <p>
            Fill in the details below to list a product on ShopZone.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="ap-grid">

            <div className="ap-field">
              <label>Product Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter Product Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ap-field">
              <label>Category</label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Mobile">📱 Mobile</option>
                <option value="Laptop">💻 Laptop</option>
                <option value="Watch">⌚ Watch</option>
                <option value="Fashion">👕 Fashion</option>
                <option value="Shoes">👟 Shoes</option>
                <option value="Accessories">🎧 Accessories</option>
              </select>
            </div>

            <div className="ap-field">
              <label>Price ($)</label>

              <input
                type="number"
                name="price"
                placeholder="0.00"
                min="1"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ap-field">
              <label>Stock</label>

              <input
                type="number"
                name="stock"
                placeholder="Available Stock"
                min="0"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ap-field ap-full">
              <label>Description</label>

              <textarea
                rows="4"
                name="description"
                placeholder="Write Product Description..."
                value={form.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="ap-field ap-full">

              <label>Product Image</label>

              <label className="ap-upload-box">

                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="ap-preview"
                  />
                ) : (
                  <div className="ap-upload-placeholder">
                    <i className="bi bi-cloud-arrow-up"></i>

                    <span>Click to Upload Image</span>
                  </div>
                )}

                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  hidden
                  required
                />

              </label>

              {form.image && (
                <small
                  style={{
                    color: "#d4af37",
                    display: "block",
                    marginTop: "10px",
                  }}
                >
                  📁 {form.image.name}
                </small>
              )}

            </div>

          </div>

          <button
            className="ap-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Adding Product...
              </>
            ) : (
              "🚀 Add Product"
            )}
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddProduct;