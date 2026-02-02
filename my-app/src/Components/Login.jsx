import React, { useState } from "react";
import LoginLogo from "../assets/Images/LoginLogo.png";
import { send } from "@emailjs/browser";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      from_name: name,
      from_email: email,
      message: message,
    };

    // Send email to your address
    send(
      "service_jx0d7bg",       // Service ID
      "template_s9dia0d",      // Template ID
      templateParams,
      "_O6lWJ33TZ9HNMlKU"     // Public Key
    )
      .then(() => {
        setStatus(
          "Message sent successfully! Check your email for confirmation."
        );

        // Reset form fields
        setName("");
        setEmail("");
        setMessage("");

        // Optional: send auto-reply to user
        send(
          "service_jx0d7bg",
          "template_auto_reply", // create a separate template in EmailJS for auto-reply
          {
            to_email: email,
            from_name: "Hensam Team",
            message: "Thank you for contacting us! We will respond shortly.",
          },
          "_O6lWJ33TZ9HNMlKU"
        ).catch((err) => console.error("Auto-reply failed:", err));
      })
      .catch((err) => {
        setStatus("Failed to send message. Please try again later.");
        console.error(err);
      });
  };

  return (
    <div className="auth-card">
      <img src={LoginLogo} alt="Logo" className="login-logo" />
      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button type="submit">Send Message</button>
      </form>

      {status && <p className="status">{status}</p>}
    </div>
  );
}

export default ContactForm;
