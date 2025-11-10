import React from 'react';
import ReactDom from 'react-dom';
import { useCart, useDispatchCart } from './components/ContextReducer';

const MODAL_STYLES = {
  position: 'fixed',
  top: '50%',
  left: '50%',
  backgroundColor: 'rgb(34,34,34)',
  transform: 'translate(-50%, -50%)',
  zIndex: 1000,
  height: '90%',
  width: '90%',
  padding: '20px',
  borderRadius: '10px',
  overflowY: 'auto',
  color: 'white',
};

const OVERLAY_STYLES = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.7)',
  zIndex: 1000,
};

export default function Modal({ onClose }) {
  let data = useCart();
  let dispatch = useDispatchCart();

  // Calculate total price
  const totalPrice = data.reduce((total, food) => total + food.price * food.qty, 0);

  const handleRemove = (index) => {
    dispatch({ type: "REMOVE", index });
  };

  return ReactDom.createPortal(
    <>
      <div style={OVERLAY_STYLES} onClick={onClose} />
      <div style={MODAL_STYLES}>
        <button
          className="btn bg-danger fs-4"
          style={{ position: "absolute", top: "10px", right: "10px" }}
          onClick={onClose}
        >
          X
        </button>

        {data.length === 0 ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            <h2>Your cart is empty 🛒</h2>
          </div>
        ) : (
          <div>
            <h2 className="mb-3">My Cart</h2>
            <table className="table table-dark table-hover">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map((food, index) => (
                  <tr key={index}>
                    <td>{food.name}</td>
                    <td>{food.qty}</td>
                    <td>₹{food.price}</td>
                    <td>₹{food.price * food.qty}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleRemove(index)}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Show total price at bottom */}
            <div className="d-flex justify-content-between align-items-center mt-3">
              <h4>Grand Total: ₹{totalPrice}</h4>
              <button 
  className="btn btn-success fs-5 px-4"
  onClick={async () => {
    const userEmail = localStorage.getItem("userEmail");
    // const response = await fetch("http://localhost:5000/api/orderData", {
    const response = await fetch("https://bellyfuel-backend.onrender.com/api/orderData", {
  
    method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_data: data,
        email: userEmail
      }),
    });

    let result = await response.json();

    if (response.ok && result.success) {
      dispatch({ type: "DROP" });
      alert("✅ Order placed successfully!");
    } else {
      alert("❌ Checkout failed!");
    }
  }}
>
  Checkout
</button>

              {/* <button className="btn btn-success fs-5 px-4">Checkout</button> */}
            </div>
          </div>
        )}
      </div>
    </>,
    document.getElementById('cart-root')
  );
}
