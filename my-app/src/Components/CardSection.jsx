import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./CardSection.css";
import ProductCard from "./ProductCard";

import Hensam1 from "../assets/Images/Hensam1.png";
import Hensam2 from "../assets/Images/Hensam2.png";
import Hensam3 from "../assets/Images/Hensam3.png";

const products = [
  { id: 1, title: "Hensam Wellness Shampoo", imageUrl: Hensam1},
  { id: 2, title: "Premium Herbal Weight Loss", imageUrl: Hensam2 },
  { id: 3, title: "Hensam Wellness Hair Oil", imageUrl: Hensam3 },
];

export default function CardSection() {
  const titleRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
        } else {
          entry.target.classList.remove("animate");
        }
      },
      { threshold: 0.4 }
    );

    if (titleRef.current) observer.observe(titleRef.current);

    return () => observer.disconnect();
  }, []);

  const handleCardClick = (id) => {
    navigate(`/products/${id}`); // Directly navigate to ProductDetail
  };

  return (
    <section className="card-section" id="products">
      <div className="card-header">
        <div className="parallax-section">
          <h1 ref={titleRef} className="main-title">
            HanSam wellness
          </h1>
        </div>

        <h2 className="category-title">Explore our Categories</h2>
        <p className="category-description">
          Discover our comprehensive range of herbal medicine categories, each
          <br />
          carefully curated to support your natural health journey
        </p>
      </div>

      <div className="card-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            imageUrl={product.imageUrl}
            onClick={() => handleCardClick(product.id)} // pass click handler
          />
        ))}
      </div>
    </section>
  );
}
