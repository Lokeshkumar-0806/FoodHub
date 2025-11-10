import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUtensils } from "react-icons/fa";
import { Badge, Button } from "react-bootstrap";
import { useCart } from "../components/ContextReducer";
import Modal from "../Modal";
import EmptyCartModal from "../EmptyCartModal";

export default function Navbar() {
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const data = useCart();

  const authToken = localStorage.getItem("authToken");

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    alert("Logout successful!");
    navigate("/");
  };

  const handleCartClick = () => setModalOpen(true);

  return (
    <>
      <nav
        className="navbar navbar-expand-lg sticky-top shadow-sm"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.7), rgba(245,245,255,0.7))",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        <div className="container">
          {/* Brand */}
          <Link
            className="navbar-brand d-flex align-items-center fw-bold text-danger fs-4"
            to="/"
            style={{ textDecoration: "none" }}
          >
            <FaUtensils className="me-2 fs-3 text-danger" />
            FoodHUb
          </Link>

          {/* Toggle button for mobile */}
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            {/* Left links */}
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link
                  to="/"
                  className="nav-link fw-semibold text-dark"
                  style={{ transition: "0.3s ease" }}
                  onMouseEnter={(e) => (e.target.style.color = "#E23744")}
                  onMouseLeave={(e) => (e.target.style.color = "black")}
                >
                  Home
                </Link>
              </li>

              {authToken && (
                <li className="nav-item">
                  <Link
                    to="/myorder"
                    className="nav-link fw-semibold text-dark"
                    style={{ transition: "0.3s ease" }}
                    onMouseEnter={(e) => (e.target.style.color = "#E23744")}
                    onMouseLeave={(e) => (e.target.style.color = "black")}
                  >
                    My Orders
                  </Link>
                </li>
              )}
            </ul>

            {/* Center Search Bar */}
            <div className="d-none d-lg-flex mx-auto" style={{ width: "35%" }}>
              <input
                type="text"
                className="form-control rounded-pill text-center shadow-sm"
                placeholder="Search food or category..."
                style={{
                  border: "1px solid #ccc",
                  transition: "0.3s",
                }}
                onFocus={(e) => (e.target.style.border = "1px solid #E23744")}
                onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
              />
            </div>

            {/* Right Side */}
            <ul className="navbar-nav ms-auto d-flex align-items-center">
              {authToken ? (
                <>
                  <li className="nav-item me-2">
                    <Button
                      variant="outline-danger"
                      className="rounded-pill px-3 fw-semibold"
                      onClick={handleCartClick}
                    >
                      🛒 Cart
                      {data.length > 0 && (
                        <Badge pill bg="danger" className="ms-2">
                          {data.length}
                        </Badge>
                      )}
                    </Button>
                  </li>
                  <li className="nav-item">
                    <button
                      className="btn btn-danger rounded-pill px-3 fw-semibold"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link
                      to="/login"
                      className="btn btn-outline-danger rounded-pill px-3 mx-1 fw-semibold"
                    >
                      Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      to="/createuser"
                      className="btn btn-danger rounded-pill px-3 fw-semibold"
                    >
                      Sign Up
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* 🛒 Cart Modal Handling */}
      {modalOpen &&
        (data.length === 0 ? (
          <EmptyCartModal onClose={() => setModalOpen(false)} />
        ) : (
          <Modal onClose={() => setModalOpen(false)}>
            <div className="text-dark">
              <h4 className="mb-3">My Cart</h4>
              {data.map((item, index) => (
                <div key={index} className="mb-2">
                  {item.name} — {item.qty} × ₹{item.price}
                </div>
              ))}
              <hr />
              <p className="fw-semibold">
                Total: ₹
                {data.reduce((acc, item) => acc + item.qty * item.price, 0)}
              </p>
              <button
                className="btn btn-danger w-100 rounded-pill mt-2"
                onClick={() => alert("Checkout flow coming soon!")}
              >
                Proceed to Checkout
              </button>
            </div>
          </Modal>
        ))}
    </>
  );
}
