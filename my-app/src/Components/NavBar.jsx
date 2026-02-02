import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa"; // using react-icons
import "./NavBar.css";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="nav-left">
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? "show" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          {/* Mobile cart link */}
          <Link to="/cart" className="mobile-only" onClick={() => setMenuOpen(false)}>
            <FaShoppingCart /> Cart
          </Link>
        </nav>
      </div>

      <div className="nav-right">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Search" />
        </div>

        {/* Desktop cart icon */}
        <Link to="/cart" className="cart-link desktop-only">
          <FaShoppingCart size={18} />
        </Link>
      </div>
    </header>
  );
}
