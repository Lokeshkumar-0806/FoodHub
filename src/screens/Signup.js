import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

export default function Signup() {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    geolocation: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("https://bellyfuel-backend.onrender.com/api/createuser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
        location: credentials.geolocation,
      }),
    });

    const json = await response.json();
    console.log(json);

    if (json.success) {
      alert("🎉 Signup Successful! Welcome to BellyFuel 🚀");
      navigate("/login");
    } else if (json.errors) {
      alert("Error: " + json.errors.map((err) => err.msg).join(", "));
    } else {
      alert("Error: " + (json.message || "Enter Valid Credentials!"));
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="signup-wrapper d-flex flex-column min-vh-100">
        {/* Animated Background */}
        <div className="bg-blobs">
          <div className="blob blob1"></div>
          <div className="blob blob2"></div>
          <div className="blob blob3"></div>
        </div>

        {/* Signup Card */}
        <div className="container d-flex justify-content-center align-items-center flex-grow-1">
          <div className="signup-card p-5 rounded-4 shadow-lg position-relative">
            <div className="text-center mb-4">
              <h2 className="fw-bold signup-title">Create Your Account 🍕</h2>
              <p className="text-muted small">
                Join BellyFuel and order your favorite food anytime!
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold text-dark">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg rounded-3 input-glow"
                  name="name"
                  value={credentials.name}
                  onChange={onChange}
                  id="name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold text-dark">
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg rounded-3 input-glow"
                  name="email"
                  value={credentials.email}
                  onChange={onChange}
                  id="email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label fw-semibold text-dark">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control form-control-lg rounded-3 input-glow"
                  name="password"
                  value={credentials.password}
                  onChange={onChange}
                  id="password"
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="location" className="form-label fw-semibold text-dark">
                  Location
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg rounded-3 input-glow"
                  name="geolocation"
                  value={credentials.geolocation}
                  onChange={onChange}
                  id="location"
                  required
                />
              </div>

              <button type="submit" className="btn w-100 py-2 fw-bold signup-btn">
                🚀 Sign Up
              </button>

              <Link
                to="/login"
                className="mt-3 btn w-100 py-2 fw-bold login-btn"
              >
                Already have an account? Login ✨
              </Link>
            </form>
          </div>
        </div>

        <Footer />
      </div>

      {/* ✅ Custom Scoped Styles */}
      <style jsx>{`
        /* Wrapper & Background */
        .signup-wrapper {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #fff4f0, #ffe4dc);
          font-family: "Poppins", sans-serif;
        }

        .bg-blobs {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 0;
        }

        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.5;
          animation: float 12s infinite alternate ease-in-out;
        }

        .blob1 {
          width: 350px;
          height: 350px;
          background: #ff7043;
          top: -60px;
          left: -100px;
        }

        .blob2 {
          width: 400px;
          height: 400px;
          background: #e23744;
          bottom: -100px;
          right: -100px;
          animation-delay: 2s;
        }

        .blob3 {
          width: 300px;
          height: 300px;
          background: #ffc1a1;
          top: 40%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation-delay: 4s;
        }

        @keyframes float {
          0% {
            transform: scale(1) translate(0, 0);
          }
          100% {
            transform: scale(1.2) translate(40px, -30px);
          }
        }

        /* Signup Card */
        .signup-card {
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          max-width: 420px;
          width: 100%;
          z-index: 1;
          transition: all 0.3s ease;
        }

        .signup-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        /* Title */
        .signup-title {
          background: linear-gradient(90deg, #e23744, #ff7043);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 1.9rem;
        }

        /* Inputs */
        .input-glow {
          border: 1px solid #ddd;
          transition: all 0.3s ease;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }

        .input-glow:focus {
          border-color: #e23744;
          box-shadow: 0 0 8px rgba(226, 55, 68, 0.4);
        }

        /* Buttons */
        .signup-btn {
          background: linear-gradient(90deg, #ff7043, #e23744);
          border: none;
          color: #fff;
          border-radius: 10px;
          font-size: 1rem;
          letter-spacing: 0.3px;
          box-shadow: 0 4px 12px rgba(226, 55, 68, 0.3);
          transition: all 0.3s ease;
        }

        .signup-btn:hover {
          transform: scale(1.03);
          box-shadow: 0 6px 18px rgba(226, 55, 68, 0.5);
        }

        .login-btn {
          background: transparent;
          border: 2px solid #e23744;
          color: #e23744;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .login-btn:hover {
          background: linear-gradient(90deg, #e23744, #ff7043);
          color: white;
          border: none;
          transform: scale(1.02);
          box-shadow: 0 4px 12px rgba(226, 55, 68, 0.3);
        }
      `}</style>
    </>
  );
}
