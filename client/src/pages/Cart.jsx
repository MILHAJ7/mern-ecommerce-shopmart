import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Shopping Cart</h2>

      {cart.length === 0 ? (
        <h4>Your Cart is Empty</h4>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item._id}
              className="card mb-3 p-3"
            >
              <h4>{item.name}</h4>

              <h5>₹ {item.price}</h5>

              <div className="d-flex align-items-center gap-2">

                <button
                  className="btn btn-danger"
                  onClick={() => decreaseQty(item._id)}
                >
                  -
                </button>

                <h5>{item.quantity}</h5>

                <button
                  className="btn btn-success"
                  onClick={() => increaseQty(item._id)}
                >
                  +
                </button>

              </div>

              <h5 className="mt-3">
                Subtotal : ₹ {item.price * item.quantity}
              </h5>

              <button
                className="btn btn-dark mt-2"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          ))}

          <hr />

          <h2>Total : ₹ {total}</h2>

         <button
  className="btn btn-primary btn-lg"
  onClick={() => navigate("/checkout")}
      >
        Checkout
     </button>
        </>
      )}
    </div>
  );
}

export default Cart;