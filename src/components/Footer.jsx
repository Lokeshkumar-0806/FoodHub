import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope, FaPhone, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      {/* Left Section: Brand */}
      <div className="footer-left">
        <h3 className="footer-logo">
          Belly<span>Fuel</span>
        </h3>
        <p className="footer-tagline">Fuel your cravings with happiness 🍔</p>
      </div>

      {/* Middle Section: Contact */}
      <div className="footer-contact">
        <span><FaEnvelope /> bellyfuel@example.com</span>
        <span><FaPhone /> +91 82858 92541</span>
      </div>

      {/* Right Section: Socials & Button */}
      <div className="footer-right">
        <div className="footer-socials">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
        </div>
        <button className="scroll-top-btn" onClick={scrollToTop}>
          <FaArrowUp /> Top
        </button>
      </div>

      {/* Bottom Strip */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} <b>BellyFuel</b> • All Rights Reserved
      </div>

      {/* ✅ Scoped CSS */}
      <style jsx>{`
        .footer {
          background: linear-gradient(90deg, #fff1ed, #ffe6e1);
          color: #222;
          width: 100%;
          padding: 1.5rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          border-top: 1px solid rgba(0, 0, 0, 0.05);
          font-family: "Poppins", sans-serif;
          position: relative;
        }

        .footer-left {
          flex: 1;
          min-width: 200px;
        }

        .footer-logo {
          font-weight: 700;
          font-size: 1.6rem;
          letter-spacing: 0.5px;
          color: #e23744;
          margin-bottom: 0.4rem;
        }

        .footer-logo span {
          color: #ff7043;
        }

        .footer-tagline {
          color: #555;
          font-size: 0.9rem;
          margin: 0;
        }

        .footer-contact {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 20px;
          color: #333;
          font-size: 0.9rem;
          flex-wrap: wrap;
        }

        .footer-contact span {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .footer-right {
          flex: 1;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 15px;
          min-width: 220px;
        }

        .footer-socials {
          display: flex;
          gap: 14px;
        }

        .footer-socials a {
          color: #222;
          font-size: 1.1rem;
          background: rgba(255, 255, 255, 0.6);
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .footer-socials a:hover {
          background: linear-gradient(90deg, #ff7043, #e23744);
          color: #fff;
          transform: translateY(-3px);
          box-shadow: 0 4px 10px rgba(226, 55, 68, 0.4);
        }

        .scroll-top-btn {
          background: linear-gradient(90deg, #e23744, #ff7043);
          color: white;
          border: none;
          padding: 8px 14px;
          border-radius: 25px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(226, 55, 68, 0.3);
          transition: all 0.3s ease;
        }

        .scroll-top-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(226, 55, 68, 0.5);
        }

        .footer-bottom {
          width: 100%;
          text-align: center;
          margin-top: 1rem;
          color: #777;
          font-size: 0.85rem;
        }

        /* ✅ Responsive */
        @media (max-width: 900px) {
          .footer {
            flex-direction: column;
            text-align: center;
            gap: 10px;
          }

          .footer-right {
            justify-content: center;
          }

          .footer-contact {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
}
