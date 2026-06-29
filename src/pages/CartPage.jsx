import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Navbar from "../components/Navbar";

function CartPage() {
  const { cartItems,increaseQuantity,decreaseQuantity,removeFromCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Shopping Cart</h1>

        <h3>Total Items: {cartItems.length}</h3>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "center",
                  border: "1px solid #ccc",
                  padding: "15px",
                  marginBottom: "15px",
                  borderRadius: "8px",
                }}
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  width="100"
                />

                <div>
                  <h3>{item.title}</h3>
                  <p><strong>Brand:</strong> {item.brand}</p>
                  <p><strong>Price:</strong> ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>

                  <button
                  onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>

                  <button
                   onClick={() => decreaseQuantity(item.id)}
                  >
                    -
                   </button>

                   <button
                   onClick={() => removeFromCart(item.id)}
                   >
                   Remove
                  </button>

                </div>
              </div>
            ))}

            <hr />

            <h2>Bill Summary</h2>

            <p>Total Items: {cartItems.length}</p>
            <p>Total Price: ₹{totalPrice}</p>
            <p>Delivery Charge: ₹0</p>

            <h2>Grand Total: ₹{totalPrice}</h2>
          </>
        )}
      </div>
    </>
  );
}

export default CartPage;