import { useEffect, useState } from "react";
import api from "../services/api";
import "./AdminDashboard.css"

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data.products);
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      alert("Product deleted");
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  // OPEN EDIT
  const startEdit = (product) => {
    setEditProduct(product);
  };

  // HANDLE CHANGE
  const handleChange = (e) => {
    setEditProduct({
      ...editProduct,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATE PRODUCT
  const updateProduct = async () => {
    try {
      await api.put(`/products/${editProduct._id}`, editProduct);
      alert("Product updated");
      setEditProduct(null);
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  
    return (
  <div className="container mt-5">
    <h2 className="text-center mb-4">🧑‍💼 Admin Dashboard</h2>

    {/* Edit Form */}
    {editProduct && (
      <div className="card shadow mb-4">
        <div className="card-body">
          <h4 className="mb-3">Edit Product</h4>

          <input
            className="form-control mb-3"
            name="name"
            value={editProduct.name}
            onChange={handleChange}
            placeholder="Name"
          />

          <input
            className="form-control mb-3"
            name="price"
            value={editProduct.price}
            onChange={handleChange}
            placeholder="Price"
          />

          <input
            className="form-control mb-3"
            name="category"
            value={editProduct.category}
            onChange={handleChange}
            placeholder="Category"
          />

          <input
            className="form-control mb-3"
            name="image"
            value={editProduct.image}
            onChange={handleChange}
            placeholder="Image URL"
          />

          <button
            className="btn btn-success me-2"
            onClick={updateProduct}
          >
            Update
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => setEditProduct(null)}
          >
            Cancel
          </button>
        </div>
      </div>
    )}

    {/* Products Table */}
    <div className="card shadow">
      <div className="card-body">
        <table className="table table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th width="180">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.category}</td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => startEdit(p)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteProduct(p._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  </div>
);
}

export default AdminDashboard;