import { useState } from "react";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    try {
      const orderData = {
        items: cart,
        totalPrice: total,
        shippingAddress: form,
      };

    const token = localStorage.getItem("token");

const res = await api.post("/orders", orderData, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

      alert("Order Placed Successfully!");

      console.log(res.data);

      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Order Failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Checkout</h2>

      <div className="row">

        {/* Form */}
        <div className="col-md-6">
          <input
            name="fullName"
            placeholder="Full Name"
            className="form-control mb-2"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone"
            className="form-control mb-2"
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            className="form-control mb-2"
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            className="form-control mb-2"
            onChange={handleChange}
          />

          <input
            name="state"
            placeholder="State"
            className="form-control mb-2"
            onChange={handleChange}
          />

          <input
            name="pincode"
            placeholder="Pincode"
            className="form-control mb-2"
            onChange={handleChange}
          />
        </div>

        {/* Order Summary */}
        <div className="col-md-6">
          <h4>Order Summary</h4>

          {cart.map((item) => (
            <div key={item._id} className="border p-2 mb-2">
              <p>{item.name}</p>
              <p>
                {item.quantity} × ₹{item.price}
              </p>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          <button
            className="btn btn-success w-100"
            onClick={placeOrder}
          >
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
}

export default Checkout;