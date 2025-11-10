import React from "react";
import { FaTrash } from "react-icons/fa";
import { useCart, useDispatchCart } from "../components/ContextReducer";

export default function Cart() {
  let data = useCart();
  let dispatch = useDispatchCart();

  let totalPrice = data.reduce((total, food) => total + food.price, 0);

  const handleCheckOut = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail");

      const orderItems = data.map((item) => ({
        name: item.name,
        qty: item.qty,
        size: item.size,
        price: item.price,
        img: item.img || "",
      }));

      const orderResponse = await fetch(
        "http://localhost:5000/payment/create-order",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: totalPrice * 100 }),
        }
      );

      const orderData = await orderResponse.json();

      const rzp1 = new window.Razorpay({
        key: "rzp_test_51M6xyzABC123",
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.id,
        name: "BellyFuel",
        description: "Order Payment",
        handler: async function (response) {
          const saveOrderRes = await fetch(
            "https://bellyfuel-backend.onrender.com/api/orderData",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: userEmail,
                order_data: orderItems,
                status: "Success",
                order_date: new Date(),
              }),
            }
          );

          const result = await saveOrderRes.json();
          if (saveOrderRes.ok && result.success) {
            dispatch({ type: "DROP" });
            alert("✅ Payment Successful & Order Placed!");
          } else {
            alert("❌ Payment succeeded but saving order failed.");
          }
        },
        theme: { color: "#E23744" },
      });

      rzp1.open();
    } catch (err) {
      console.error("Checkout error:", err);
      alert("❌ Checkout failed. Try again.");
    }
  };

  // Empty Cart UI
  if (data.length === 0) {
    return (
      <div className="empty-cart d-flex flex-column justify-content-center align-items-center text-center min-vh-100">
        <img
          src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-6103835-5049997.png"
          alt="Empty Cart"
          className="mb-4"
          style={{ width: "250px", opacity: "0.9" }}
        />
        <h3 className="fw-bold text-muted">Your Cart is Empty 😢</h3>
        <p className="text-secondary">Add some delicious items to get started 🍕</p>
        <a href="/" className="btn back-btn mt-3 px-4 py-2">
          Go to Menu
        </a>

        <style jsx>{`
          .empty-cart {
            background: linear-gradient(135deg, #fff4f0, #ffe4dc);
            font-family: "Poppins", sans-serif;
          }
          .back-btn {
            background: linear-gradient(90deg, #e23744, #ff7043);
            color: white;
            font-weight: 600;
            border-radius: 12px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(226, 55, 68, 0.3);
          }
          .back-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 6px 18px rgba(226, 55, 68, 0.5);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="cart-page py-5 min-vh-100">
      <div className="container">
        <h2 className="fw-bold text-center mb-5 cart-title">🛒 Your Cart</h2>

        <div className="cart-card p-4 rounded-4 shadow-lg mb-5">
          <div className="table-responsive">
            <table className="table align-middle text-center">
              <thead className="table-header">
                <tr>
                  <th>#</th>
                  <th>Item</th>
                  <th>Quantity</th>
                  <th>Size</th>
                  <th>Price</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.map((food, index) => (
                  <tr key={index} className="cart-row">
                    <td>{index + 1}</td>
                    <td className="d-flex align-items-center justify-content-center gap-3">
                      <img
                        src={food.img || "https://via.placeholder.com/80"}
                        alt={food.name}
                        className="rounded-3"
                        style={{
                          width: "70px",
                          height: "60px",
                          objectFit: "cover",
                        }}
                      />
                      <span className="fw-semibold text-dark">{food.name}</span>
                    </td>
                    <td>{food.qty}</td>
                    <td>{food.size}</td>
                    <td className="fw-bold text-success">₹{food.price}</td>
                    <td>
                      <button
                        type="button"
                        className="btn p-0"
                        onClick={() => dispatch({ type: "REMOVE", index })}
                      >
                        <FaTrash
                          style={{ color: "#e23744", cursor: "pointer" }}
                          size={18}
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Checkout Section */}
          <div className="checkout-section d-flex justify-content-between align-items-center mt-4 flex-wrap">
            <h4 className="fw-bold mb-2">
              Total Price: <span className="text-success">₹{totalPrice}</span>
            </h4>
            <button
              className="btn checkout-btn mt-2 px-5 py-2"
              onClick={handleCheckOut}
            >
              Proceed to Checkout 🚀
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Scoped Styles */}
      <style jsx>{`
        .cart-page {
          background: linear-gradient(135deg, #fff4f0, #ffe4dc);
          font-family: "Poppins", sans-serif;
        }

        .cart-title {
          background: linear-gradient(90deg, #e23744, #ff7043);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 2rem;
        }

        .cart-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          transition: all 0.3s ease;
        }

        .cart-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .table-header {
          background-color: #fff0eb;
          color: #e23744;
          font-weight: 600;
          border-radius: 12px;
        }

        .cart-row:hover {
          background-color: #fff8f6;
          transition: 0.2s ease-in-out;
        }

        .checkout-section {
          border-top: 1px solid #eee;
          padding-top: 15px;
        }

        .checkout-btn {
          background: linear-gradient(90deg, #e23744, #ff7043);
          color: #fff;
          font-weight: 600;
          border-radius: 10px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(226, 55, 68, 0.3);
        }

        .checkout-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 18px rgba(226, 55, 68, 0.5);
        }
      `}</style>
    </div>
  );
}
