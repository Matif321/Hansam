import React from 'react';
import "./Hero.css";
import HeroImage from '../assets/images/HeroImage.png';

export default function Hero() {

  const scrollToProducts = () => {
    const section = document.getElementById("products");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main
      className="hero-section"
      style={{ backgroundImage: `url(${HeroImage})` }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="brand-tag">🌿 HanSam Herbal Wellness</span>

        <h2>Nature’s Science<br />for Better Living</h2>

        <p>
          Premium herbal formulations crafted to support<br />
          balance, vitality, and everyday wellness.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn" onClick={scrollToProducts}>
            Explore Products
          </button>
        </div>

        <small className="trust-line">
          100% Natural • Lab-Tested • Tradition Inspired
        </small>
      </div>
    </main>
  );
}
