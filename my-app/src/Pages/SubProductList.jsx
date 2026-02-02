import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./SubProductList.css";

// Import all images
import sub1 from "../assets/Images/CardImg1.jpg";
import sub2 from "../assets/Images/CardImg1.jpg";
import sub3 from "../assets/Images/CardImg1.jpg";
import sub4 from "../assets/Images/CardImg1.jpg";
import sub5 from "../assets/Images/CardImg1.jpg";

export default function SubProductList() {
  const { productId } = useParams();
  const navigate = useNavigate();

  // Define sub-products for each main card
  const subProductsData = {
    1: [
      { id: 1, title: "Blood sugar support", image: sub1, price: 399, reviews: 987 },
      { id: 2, title: "Weight management", image: sub2, price: 399, reviews: 987 },
      { id: 3, title: "Men vitality", image: sub3, price: 399, reviews: 987 },
      { id: 4, title: "Herbal immunity booster", image: sub4, price: 399, reviews: 987 },
    ],

    2: [
      { id: 1, title: "Immunity booster A", image: sub1, price: 299, reviews: 500 },
      { id: 2, title: "Immunity booster B", image: sub2, price: 349, reviews: 400 },
      { id: 3, title: "Immunity booster C", image: sub3, price: 379, reviews: 450 },
      { id: 4, title: "Immunity booster D", image: sub3, price: 379, reviews: 450 },
      { id: 5, title: "Immunity booster E", image: sub3, price: 379, reviews: 450 },
      { id: 6, title: "Immunity booster F", image: sub3, price: 379, reviews: 450 },
      { id: 7, title: "Immunity booster G", image: sub3, price: 379, reviews: 450 },
    ],
    
    3: [
      { id: 1, title: "Energy supplement A", image: sub3, price: 499, reviews: 250 },
      { id: 2, title: "Energy supplement B", image: sub4, price: 549, reviews: 300 },
      { id: 3, title: "Energy supplement C", image: sub5, price: 599, reviews: 100 },
      { id: 4, title: "Energy supplement D", image: sub5, price: 599, reviews: 100 },
    ],

    4: [
      { id: 1, title: "Vitamin C Booster", image: sub1, price: 399, reviews: 800 },
      { id: 2, title: "Vitamin D Strong", image: sub2, price: 420, reviews: 650 },
      { id: 3, title: "Multivitamin Mix", image: sub3, price: 450, reviews: 700 },
      { id: 4, title: "Immunity Gummies", image: sub4, price: 350, reviews: 300 },
    ],

    5: [
      { id: 1, title: "Hair Growth Oil", image: sub1, price: 550, reviews: 900 },
      { id: 2, title: "Anti Hairfall Serum", image: sub2, price: 650, reviews: 850 },
      { id: 3, title: "Anti Hairfall Serum", image: sub2, price: 650, reviews: 850 },
    ],

    6: [
      { id: 1, title: "Skin Glow Serum", image: sub3, price: 699, reviews: 1000 },
      { id: 2, title: "Anti Acne Pack", image: sub4, price: 499, reviews: 750 },
      { id: 3, title: "Whitening Cream", image: sub5, price: 850, reviews: 600 },
      { id: 4, title: "Whitening Cream", image: sub5, price: 850, reviews: 600 },
      { id: 5, title: "Whitening Cream", image: sub5, price: 850, reviews: 600 },
      { id: 6, title: "Whitening Cream", image: sub5, price: 850, reviews: 600 },
      { id: 7, title: "Whitening Cream", image: sub5, price: 850, reviews: 600 },
      { id: 8, title: "Whitening Cream", image: sub5, price: 850, reviews: 600 },
    ],

    7: [
      { id: 1, title: "Joint Pain Relief", image: sub1, price: 450, reviews: 400 },
      { id: 2, title: "Bone Strength Tablets", image: sub2, price: 520, reviews: 380 },
      { id: 3, title: "Bone Strength Tablets", image: sub2, price: 520, reviews: 380 },
      { id: 4, title: "Bone Strength Tablets", image: sub2, price: 520, reviews: 380 },
    ],

    8: [
      { id: 1, title: "Heart Care Supplement", image: sub3, price: 799, reviews: 900 },
      { id: 2, title: "Cholesterol Control", image: sub4, price: 650, reviews: 800 },
      { id: 3, title: "Blood Pressure Support", image: sub5, price: 550, reviews: 700 },
      { id: 4, title: "Blood Pressure Support", image: sub5, price: 550, reviews: 700 },
    ],
  };

  const subProducts = subProductsData[productId] || [];

  const handleAddToCart = (subId) => {
    navigate(`/products/${productId}/subproducts/${subId}`);
  };
  const mainProductTitles = {
  1: "Main products",
  2: "Functional herbal teas",
  3: "Honey based",
  4: "Instant herbal drinks",
  5: "Topical and body care",
  6: "Natural Skincare",
  7: "Natural Skincare",
  8: "Natural Skincare",
};
  return (
    <div className="subcard-container">
    <h2 className="subcard-title">{mainProductTitles[productId]}</h2>
      <div className="subcard-grid">{subProducts.map((item) => (
          <div className="subcard" key={item.id}>
            <img src={item.image} alt={item.title} className="subcard-image" />

            <button className="subcard-btn" onClick={() => handleAddToCart(item.id)}>
              Add to Cart
            </button>

            <p className="subcard-text">{item.title}</p>
            <p className="subcard-review">⭐⭐⭐⭐⭐ review ({item.reviews})</p>
            <p className="subcard-price">RS: {item.price} <span>499</span></p>
          </div>
        ))}
      </div>
    </div>
  );
}
