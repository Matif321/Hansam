import React, { useState } from "react";

function ForgotPassword({ setCurrentScreen }) {
  const [email, setEmail] = useState("");

  return (
    <div className="auth-wrapper">
      <div className="auth-card forgot-card">
        <h2>Forgot Password</h2>

        <div className="input-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Instead of a button, clickable text */}
        <span
          className="next-text"
          onClick={() => setCurrentScreen("verification")}
        >
          Next
        </span>

        <span
          className="back-text"
          onClick={() => setCurrentScreen("login")}
        >
          Back to Login
        </span>
      </div>
    </div>
  );
}

export default ForgotPassword;
