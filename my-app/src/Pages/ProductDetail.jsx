import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { products } from "../Data/products";
import "../Pages/ProductDetail.css";
import aboutImg from "../assets/Images/AboutUS.jpg";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { productId } = useParams();
  const { addToCart } = useCart();

  const mainProduct = products.find((p) => p.id === Number(productId));
  if (!mainProduct) return <h2>Product not found</h2>;

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [pack, setPack] = useState(mainProduct.subproducts[0].packSize || 1);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [qty, setQty] = useState(1);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [selectedSubproduct, setSelectedSubproduct] = useState(mainProduct.subproducts[0]);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [expanded, setExpanded] = useState(false);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [added, setAdded] = useState(false);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    const sub = mainProduct.subproducts.find((s) => s.packSize === pack) || mainProduct.subproducts[0];
    setSelectedSubproduct(sub);
  }, [pack, mainProduct.subproducts]);

  const subtotal = selectedSubproduct.price * qty * pack;
  const shortText = selectedSubproduct.desc2?.replace(/<[^>]+>/g, "").slice(0, 250);

  const handleAddToCart = () => {
    const uniqueCartId = `${mainProduct.id}-${selectedSubproduct.packSize}`;
    addToCart({
      id: uniqueCartId,
      name: selectedSubproduct.title,
      price: selectedSubproduct.price,
      imageSrc: selectedSubproduct.image || aboutImg,
      quantity: qty * pack,
      pack,
    });
    setAdded(true);
  };

  return (
    <div className="product-detail">
      <h2 className="page-title">{selectedSubproduct.title}</h2>

      <div className="detail-wrapper">
        <div className="detail-image">
          <img src={selectedSubproduct.image || aboutImg} alt={selectedSubproduct.title} />

          <div className="image-actions">
            <button className={`cart ${added ? "added" : ""}`} onClick={handleAddToCart} disabled={added}>
              {added ? "Added to Cart ✅" : "Add to Cart"}
            </button>
            <button className="buy">Buy it Now</button>
          </div>
        </div>

        <div className="detail-content">
          <h3>{selectedSubproduct.title}</h3>
          <div className="rating">★★★★☆ <span>review ({selectedSubproduct.reviews || 987})</span></div>
          <div className="price">
            <span className="old">RS: {selectedSubproduct.oldPrice || 499}</span>
            <span className="new">RS: {selectedSubproduct.price || 399}</span>
          </div>

          <h4>Quantity :</h4>
          <div className="qty">
            <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <p className="subtotal">Subtotal: RS {subtotal}</p>

          <h4>Product Details</h4>
          <p className="desc">
            {!expanded ? (
              <>
                {shortText}
                <span className="see-more-inline" onClick={() => setExpanded(true)}>... Read more</span>
              </>
            ) : (
              <>
                <span dangerouslySetInnerHTML={{ __html: selectedSubproduct.desc2 }} />
                <span className="see-more-inline" onClick={() => setExpanded(false)}> Read less</span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
