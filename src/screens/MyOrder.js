import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";

export default function MyOrder() {
  const [orderData, setOrderData] = useState([]);

  const fetchMyOrder = async () => {
    try {
      const response = await fetch("https://bellyfuel-backend.onrender.com/api/myorderData", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: localStorage.getItem("userEmail") }),
      });

      const data = await response.json();
      setOrderData(data.orderData || []);
      console.log("My Orders:", data.orderData);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchMyOrder();
  }, []);

  return (
    <div className="myorder-page d-flex flex-column min-vh-100">
      {/* Page Content */}
      <div className="container py-5 flex-grow-1">
        <h2 className="fw-bold text-center mb-5 page-title">🛍️ My Orders</h2>

        {orderData.length === 0 ? (
          <div
            className="d-flex flex-column align-items-center justify-content-center"
            style={{ height: "50vh" }}
          >
            <img
              src="https://images.unsplash.com/photo-1616715320643-b6d9214b9946?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
              alt="No Orders"
              style={{ width: "220px", marginBottom: "20px", opacity: "0.9" }}
            />
            <p className="text-muted fs-5 text-center">
              You haven’t placed any orders yet 😢
            </p>
          </div>
        ) : (
          orderData.map((order, idx) => (
            <div key={idx}>
              {order.order_data.map((data, j) => (
                <div key={j} className="order-card p-4 mb-5 rounded-4 shadow-lg">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="order-date-badge">
                      {new Date(data.order_date).toDateString()}
                    </span>
                    <span className="order-status">Delivered ✅</span>
                  </div>
                  <hr />

                  <div className="row g-3">
                    {data.items.map((item, i) => (
                      <div key={i} className="col-12 col-md-6 col-lg-4">
                        <div className="item-card p-3 rounded-3 shadow-sm h-100">
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={item.img || "https://via.placeholder.com/100x80?text=Food"}
                              alt={item.name}
                              className="rounded-3"
                              style={{ width: "90px", height: "70px", objectFit: "cover" }}
                            />
                            <div>
                              <h6 className="fw-semibold mb-1 text-dark">{item.name}</h6>
                              <p className="text-muted small mb-0">
                                Qty: {item.qty} | Size: {item.size}
                              </p>
                              <p className="fw-bold text-success mt-1 mb-0">
                                ₹ {item.price}/-
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </div>

      {/* Footer always at bottom */}
      <Footer />

      {/* ✅ Styles */}
      <style jsx>{`
        .myorder-page {
          background: linear-gradient(135deg, #fff4f0, #ffe4dc);
          font-family: "Poppins", sans-serif;
        }

        .page-title {
          background: linear-gradient(90deg, #e23744, #ff7043);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 0.5px;
          font-size: 2rem;
        }

        .order-card {
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .order-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.1);
        }

        .order-date-badge {
          background: linear-gradient(90deg, #e23744, #ff7043);
          color: #fff;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
          box-shadow: 0 2px 8px rgba(226, 55, 68, 0.3);
        }

        .order-status {
          color: #28a745;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .item-card {
          background: #fff;
          transition: all 0.3s ease;
        }

        .item-card:hover {
          background: #fff8f7;
          transform: scale(1.02);
          box-shadow: 0 4px 14px rgba(226, 55, 68, 0.15);
        }

        @media (max-width: 768px) {
          .order-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
