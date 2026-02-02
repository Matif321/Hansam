import React, { useState } from "react";

function SignUp({ setCurrentScreen }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignUp = () => {
    // Optional: simple validation
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setCurrentScreen("login"); // return to login after signup
  };

  return (
    <div className="auth-card">
      <h2>Sign Up</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="input-group">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="input-group">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="input-group">
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
      </div>

      <button onClick={handleSignUp} className="send-btn ">Sign Up</button>

      <span
        className="back-text"
        onClick={() => setCurrentScreen("login")}
      >
        Back to Login
      </span>
    </div>
  );
}

export default SignUp;
