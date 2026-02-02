import React, { useState, useEffect } from "react";
import "./ContactUs.css";

export default function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [statusType, setStatusType] = useState("success"); // success or error for styling

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setStatusType("error");
      setStatus("Please fill all fields.");
      return;
    }

    setSending(true);
    setStatus("");
    setStatusType("success");

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwPAqoCSFU9lYc6Q7w5ABqlb7e3UEwQykObe1lljjHRs19KF0DZoIbv5Hx7FnRbPi-H/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            name: name,
            email: email,
            message: message,
          }),
        }
      );

      const text = await response.text();

      if (text === "success") {
        setStatusType("success");
        setStatus("✅ Message sent successfully! We'll contact you soon.");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatusType("error");
        setStatus("❌ Failed to send message. Please try again.");
      }

    } catch (error) {
      console.error(error);
      setStatusType("error");
      setStatus("❌ Something went wrong. Try again later.");
    } finally {
      setSending(false);
    }
  };

  // Automatically hide the message after 30 seconds
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 1000); // 30000ms = 30sec
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className="contact-card-wrapper">
      <div className="contact-card">

        <header className="contact-header">
          <h1>Get in Touch</h1>
          <p>
            We'd love to hear from you. Please fill out the form below or <br />
            reach us directly.
          </p>
        </header>

        <div className="contact-content">

          {/* Contact Form */}
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Name :</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email :</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Message :</label>
                <textarea
                  rows="5"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="submit-button" disabled={sending}>
                {sending ? "Sending..." : "Send Message"}
              </button>

              {/* Status Message */}
              {status && (
                <p className={`form-status ${statusType}`}>
                  {status}
                </p>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info-container">
            <h2>Contact Information</h2>

            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <p>
                5th floor, Joy Building, 28-11 Teheran-ro 1-gil,
                Gangnam District, Seoul
              </p>
            </div>

            <div className="info-item">
              <i className="fas fa-phone"></i>
              <p>+92 310 5608442</p>
            </div>

            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <p>koreanzaa@gmail.com</p>
            </div>

            <div className="info-item">
              <i className="fas fa-building"></i>
              <p><strong>Head Office:</strong> Islamabad, Pakistan</p>
            </div>

            <div className="info-item">
              <i className="fas fa-store"></i>
              <p><strong>Franchise:</strong> Peshawar, Pakistan</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
