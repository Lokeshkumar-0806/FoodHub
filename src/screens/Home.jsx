import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Card from "../components/Card";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Home.css"; // custom styles

export default function Home() {
  const [search, setSearch] = useState("");
  const [foodCat, setFoodCat] = useState([]);
  const [foodItem, setFoodItem] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 800 });
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await fetch("https://foodhubbackend-1-cpph.onrender.com/api/display", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      console.log("Food API Response:", data);

      const items = Array.isArray(data[0]) ? data[0] : data.food_items || [];
      const categories = Array.isArray(data[1]) ? data[1] : data.food_category || [];

      setFoodItem(items);
      setFoodCat(categories);
    } catch (error) {
      console.error("Error fetching food data:", error);
    }
  };

  return (
    <div className="home-bg">
      {/* 🔸 Hero Section */}
      <section className="hero-section text-white d-flex align-items-center">
        <div className="hero-overlay"></div>

        <div className="container position-relative z-3">
          <div className="row align-items-center">
            {/* Left side — text + search */}
            <div className="col-lg-6 text-center text-lg-start mb-4 mb-lg-0">
              <h1 className="display-5 fw-bold text-light mb-3">
                Discover the Best Food Near You 🍕
              </h1>
              <p className="lead mb-4 text-light">
                Order your cravings from top-rated restaurants — fast, fresh, and delicious.
              </p>
              <div className="search-bar mx-auto mx-lg-0">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search for meals or categories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Right side — hero image */}
            <div className="col-lg-6 text-center" data-aos="zoom-in">
              <img
                src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800&auto=format&fit=crop"
                alt="Delicious Food"
                className="img-fluid hero-img rounded-4 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 Banner Section */}
      <section className="banner-section py-5" data-aos="fade-up">
        <div className="container">
          <div
            id="promoCarousel"
            className="carousel slide carousel-fade"
            data-bs-ride="carousel"
            data-bs-interval="3000"
          >
            <div className="carousel-inner rounded-4 shadow-lg overflow-hidden">
              <div className="carousel-item active">
                <img
                  src="https://images.unsplash.com/photo-1673006768205-b9a7bc6842a5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
                  className="d-block w-100"
                  alt="Fast Delivery"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://plus.unsplash.com/premium_photo-1666353535582-9268ce1a981c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1190"
                  className="d-block w-100"
                  alt="Special Offer"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://images.unsplash.com/photo-1673006768485-3b590a2fa8fb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1265"
                  className="d-block w-100"
                  alt="Food Discount"
                />
              </div>
            </div>

            {/* Carousel Controls */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#promoCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#promoCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </section>

      {/* 🔸 Categories & Items */}
      <div className="container py-5">
        {foodCat.length > 0 ? (
          foodCat.map((cat) => {
            const filteredItems = foodItem.filter(
              (item) =>
                item.CategoryName === cat.CategoryName &&
                (item.name.toLowerCase().includes(search.toLowerCase()) ||
                  cat.CategoryName.toLowerCase().includes(search.toLowerCase()))
            );

            if (filteredItems.length === 0) return null;

            return (
              <div key={cat._id} className="mb-5" data-aos="fade-up">
                <h3 className="fw-bold text-dark mb-3">{cat.CategoryName}</h3>
                <div className="row g-4">
                  {filteredItems.map((it) => (
                    <div key={it._id} className="col-12 col-md-6 col-lg-3">
                      <div className="food-card h-100 shadow-sm border-0 rounded-4">
                        <Card foodItem={it} options={it.options} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-muted fs-5">Loading food data...</p>
        )}
      </div>

      <Footer />
    </div>
  );
}
