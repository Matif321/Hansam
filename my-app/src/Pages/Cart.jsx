// Cart.jsx
import React from "react";
import "./Cart.css";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, updateQuantity } = useCart();

  const calculateItemSubTotal = (price, quantity) =>
    price * quantity;

  const calculateTotal = () =>
    cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

  return (
    <div className="page-container">
      <div className="cart-wrapper">
        <h1 className="main-title">Your shopping cart</h1>

        <div className="cart-content">
          <div className="product-table-container">
            {cartItems.length === 0 ? (
              <p style={{ textAlign: "center", padding: "40px" }}>
                Your cart is empty
              </p>
            ) : (
              <table className="product-table">
                <thead>
                  <tr className="table-header-row">
                    <th className="header-product">Product</th>
                    <th className="header-price">Price</th>
                    <th className="header-quantities">Quantities</th>
                    <th className="header-subtotal">SubTotal</th>
                  </tr>
                </thead>

                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id} className="product-row">
                      <td className="product-details">
                        <img
                          src={item.imageSrc}
                          alt={item.name}
                          className="product-image"
                        />
                        <span className="product-name">
                          {item.name}
                        </span>
                      </td>

                      <td className="product-cell price-column">
                        RS {item.price}
                      </td>

                      <td className="product-cell quantities-column">
                        <div className="quantity-controls">
                          <button
                            className="quantity-btn"
                            onClick={() =>
                              updateQuantity(item.id, -1)
                            }
                          >
                            -
                          </button>
                          <span className="quantity-value">
                            {item.quantity}
                          </span>
                          <button
                            className="quantity-btn"
                            onClick={() =>
                              updateQuantity(item.id, 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </td>

                      <td className="product-cell subtotal-column">
                        RS{" "}
                        {calculateItemSubTotal(
                          item.price,
                          item.quantity
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="order-summary">
            <h2 className="summary-title">Order summary</h2>

            <div className="summary-row">
              <span className="label">SubTotal</span>
              <span className="value">
                RS {calculateTotal()}
              </span>
            </div>

            <div className="summary-row shipping-row">
              <span className="label">Shipping</span>
              <span className="shipping-value">
                Calculated at <br /> next step
              </span>
            </div>
            <div className="summary-row total-row">
              <span className="label total-label">Total</span>
              <span className="value total-value">
                RS {calculateTotal()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
