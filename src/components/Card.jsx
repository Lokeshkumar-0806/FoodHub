import React, { useState } from "react";
import { useCart, useDispatchCart } from "../components/ContextReducer";

export default function Card(props) {
  let dispatch = useDispatchCart();
  let data = useCart();

  // ✅ Handle options safely
  let options = {};
  if (Array.isArray(props.options) && props.options.length > 0) {
    options = props.options[0];
  } else if (typeof props.options === "object" && props.options !== null) {
    options = props.options;
  }
  let priceOptions = Object.keys(options || {});

  let foodItem = props.foodItem;
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(priceOptions[0] || "");

  const handleAddToCart = async () => {
    await dispatch({
      type: "ADD",
      id: foodItem._id,
      name: foodItem.name,
      price: qty * parseInt(options[size] || 0),
      qty: parseInt(qty),
      size: size,
      img: foodItem.img || "",
    });
  };

  const totalPrice = qty * parseInt(options[size] || 0);

  return (
    <div className="food-card-container" data-aos="fade-up">
      <div className="card shadow-lg border-0 food-card h-100 mx-auto">
        {/* ✅ Image Section */}
        <div className="img-wrapper">
          <img
            src={foodItem.img}
            alt={foodItem.name}
            className="card-img-top"
            onError={(e) =>
              (e.target.src = "https://via.placeholder.com/300x200?text=Food")
            }
          />
          <div className="img-overlay">
            <span className="badge bg-success">Best Seller</span>
          </div>
        </div>

        {/* ✅ Card Body */}
        <div className="card-body d-flex flex-column justify-content-between p-3">
          <div>
            <h5 className="fw-semibold text-dark mb-1 text-truncate">
              {foodItem.name}
            </h5>
            <p className="text-muted small mb-3">
              {foodItem.description || "Freshly prepared and delicious."}
            </p>
          </div>

          {/* ✅ Selectors & Price Section */}
          <div className="d-flex flex-wrap align-items-center justify-content-between mb-3 p-2 selector-area">
            {/* Quantity */}
            <div className="d-flex flex-column align-items-start">
              <label className="small text-muted mb-1">Qty</label>
              <select
                className="custom-select"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              >
                {Array.from(Array(6), (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>

            {/* Size */}
            <div className="d-flex flex-column align-items-start">
              <label className="small text-muted mb-1">Size</label>
              <select
                className="custom-select"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                {priceOptions.map((sizeKey) => (
                  <option key={sizeKey} value={sizeKey}>
                    {sizeKey}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div className="text-end">
              <label className="small text-muted mb-1">Price</label>
              <h5 className="fw-bold text-success mb-0">₹ {totalPrice}</h5>
            </div>
          </div>

          {/* ✅ Add to Cart Button */}
          <div className="text-center mt-2">
            <button className="btn add-btn px-4 py-2" onClick={handleAddToCart}>
              <i className="bi bi-cart-plus me-2"></i> Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Custom Styling */}
      <style jsx>{`
        .food-card-container {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .food-card {
          border-radius: 20px;
          background: #ffffff;
          overflow: hidden;
          transition: all 0.3s ease-in-out;
          width: 20rem; /* 👈 wider card */
        }

        .food-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }

        .img-wrapper {
          position: relative;
          height: 190px;
          overflow: hidden;
          border-top-left-radius: 20px;
          border-top-right-radius: 20px;
        }

        .img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .food-card:hover img {
          transform: scale(1.08);
        }

        .img-overlay {
          position: absolute;
          top: 10px;
          left: 10px;
        }

        .selector-area {
          background-color: #fafafa;
          border-radius: 12px;
        }

        .custom-select {
          background-color: #f8f9fa;
          color: #333;
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 6px 10px;
          font-weight: 500;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          transition: all 0.2s ease;
          min-width: 70px;
        }

        .custom-select:hover {
          background-color: #f1f1f1;
        }

        /* ✅ Wider Add to Cart Button */
        .add-btn {
          background: linear-gradient(90deg, #ff7043, #e23744);
          color: white;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          width: 100%;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(226, 55, 68, 0.3);
          letter-spacing: 0.4px;
        }

        .add-btn:hover {
          transform: scale(1.05);
          background: linear-gradient(90deg, #e23744, #d12f3a);
          box-shadow: 0 6px 16px rgba(226, 55, 68, 0.4);
        }

        .badge {
          font-size: 0.7rem;
          padding: 0.4em 0.6em;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
}
