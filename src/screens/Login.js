import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

export default function Login() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("https://bellyfuel-backend.onrender.com/api/loginuser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });

    const json = await response.json();
    if (json.success) {
      localStorage.setItem("userEmail", credentials.email);
      localStorage.setItem("authToken", json.authToken);
      alert("✅ Login Successful!");
      navigate("/");
    } else {
      alert("❌ Invalid credentials. Try again!");
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="login-wrapper d-flex flex-column min-vh-100">
        {/* Animated Background Blobs */}
        <div className="bg-blobs">
          <div className="blob blob1"></div>
          <div className="blob blob2"></div>
          <div className="blob blob3"></div>
        </div>

        {/* Login Card */}
        <div className="container d-flex justify-content-center align-items-center flex-grow-1">
          <div className="login-card p-5 rounded-4 shadow-lg position-relative">
            <div className="text-center mb-4">
              <h2 className="fw-bold mb-1 login-title">Welcome Back 👋</h2>
              <p className="text-muted mb-4 small">Log in to fuel your cravings 🍕</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-dark">
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg rounded-3 input-glow"
                  name="email"
                  value={credentials.email}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control form-control-lg rounded-3 input-glow"
                  name="password"
                  value={credentials.password}
                  onChange={onChange}
                  required
                />
              </div>

              <button type="submit" className="btn w-100 py-2 fw-bold login-btn">
                🚀 Login
              </button>

              <Link
                to="/createuser"
                className="mt-3 btn w-100 py-2 fw-bold signup-btn"
              >
                ✨ Create Account
              </Link>
            </form>
          </div>
        </div>

        <Footer />
      </div>

      {/* ✅ Custom Styles */}
      <style jsx>{`
        /* Wrapper Background */
        .login-wrapper {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #fff4f0, #ffe4dc);
          font-family: "Poppins", sans-serif;
        }

        /* Animated background blobs */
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
          animation: moveBlobs 12s infinite alternate ease-in-out;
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
          bottom: -80px;
          right: -80px;
          animation-delay: 3s;
        }

        .blob3 {
          width: 300px;
          height: 300px;
          background: #ffc1a1;
          top: 40%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation-delay: 5s;
        }

        @keyframes moveBlobs {
          0% {
            transform: scale(1) translate(0, 0);
          }
          100% {
            transform: scale(1.2) translate(40px, -30px);
          }
        }

        /* Login Card */
        .login-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          max-width: 420px;
          width: 100%;
          z-index: 1;
          transition: all 0.3s ease;
        }

        .login-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
        }

        /* Title Animation */
        .login-title {
          background: linear-gradient(90deg, #e23744, #ff7043);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 1.9rem;
          letter-spacing: 0.5px;
          animation: fadeIn 1.2s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
        .login-btn {
          background: linear-gradient(90deg, #ff7043, #e23744);
          border: none;
          color: #fff;
          border-radius: 10px;
          font-size: 1rem;
          letter-spacing: 0.3px;
          box-shadow: 0 4px 12px rgba(226, 55, 68, 0.3);
          transition: all 0.3s ease;
        }

        .login-btn:hover {
          transform: scale(1.03);
          box-shadow: 0 6px 18px rgba(226, 55, 68, 0.5);
        }

        .signup-btn {
          background: transparent;
          border: 2px solid #e23744;
          color: #e23744;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .signup-btn:hover {
          background: linear-gradient(90deg, #e23744, #ff7043);
          color: white;
          transform: scale(1.02);
          box-shadow: 0 4px 12px rgba(226, 55, 68, 0.3);
        }
      `}</style>
    </>
  );
}
