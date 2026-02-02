import React, { useState, useEffect } from "react";
import "./ImageSlider.css";

import img1 from "../assets/Images/slider1.png";
import img2 from "../assets/Images/slider2.png";
import img3 from "../assets/Images/ImageSlider3.jpg";

const images = [
{ src: img1, caption: "Our premium natural products for your wellness." },
{ src: img2, caption: "Experience the finest quality with HanSam." },
{ src: img3, caption: "Crafted with care for a healthy lifestyle." },
];

export default function ImageSlider() {
const [current, setCurrent] = useState(0);

useEffect(() => {
    const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
}, []);

return (
    <>
    <div className="Image-slider-container">
    <h2 className="Image-title">New Arrival</h2>

    <div className="slider">
        {images.map((item, index) => {
        let slideClass = "slide";
        if (index === current) {
          if (index === 2) {
              slideClass += " active-left"; // 3rd image slides from left
            } else {
              slideClass += " active-right"; // 1st & 2nd slide from right
            }
        }
        return (
            <div className={slideClass} key={index}>
            <img src={item.src} alt="slider-img" className="slider-img" />
            </div>
        );
        })}

        <div className="dots">
        {images.map((_, index) => (
            <span
            key={index}
            className={index === current ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
            ></span>
        ))}
        </div>
    </div>

    
    </div>
     <div class="ImageSliderText">
    <h3>Our Mission Your Journey to Natural Wellness Starts with HanSam</h3>
    <p>
      At HanSam Wellness, our mission is to help people achieve a healthy and balanced life through the power of nature. We believe true wellness begins with pure, natural ingredients that restore harmony to body and mind. Every product we create is crafted with care, combining traditional herbal wisdom with modern science to support your well-being in the most natural way possible. Because at HanSam, your health and happiness always come first.
    </p>

    <h3>Wellness Rooted in Trust and Purity</h3>
    <p>
      At HanSam Wellness, we believe that true wellness begins with trust and purity. Every product we create is made from carefully selected natural ingredients, ensuring the highest standards of quality and effectiveness. Our commitment is to provide you with herbal solutions that are safe, authentic, and crafted with care. With HanSam, you can feel confident knowing that every product is inspired by nature and guided by a promise of purity.
    </p>

    
  </div>
    </>
);

}
