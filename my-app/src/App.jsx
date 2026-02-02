import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import NavBar from "./Components/NavBar";
import Hero from "./Components/Hero";
import CardSection from "./Components/CardSection";
import ImageSlider from "./Components/ImageSlider";
import Footer from "./Components/Footer";
import Testimonials from "./Components/Testimonials.jsx";
import AboutUs from "./Pages/AboutUs";
import ContactUs from "./Pages/ContactUs";
import Cart from "./Pages/Cart";
import ProductDetail from "./Pages/ProductDetail";
import AuthLayout from "./Components/AuthLayout.jsx";

function App() {
  return (
    <CartProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <CardSection />
                <ImageSlider />
                <Testimonials />
                <Footer />
              </>
            }
          />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/login" element={<AuthLayout />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
