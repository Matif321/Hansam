import React, { useState } from "react";

function ResetPassword({ setCurrentScreen }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleReset = () => {
    if (password !== confirmPassword) return; // frontend-only
    setCurrentScreen("login");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-icon">🔑</div>
        <h2>Reset Password</h2>

        <div className="input-group">
          <input
            type="password"
            placeholder="New Password"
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

        <button onClick={handleReset} className="send-btn ">Reset</button>
      </div>
    </div>
  );
}

export default ResetPassword;
