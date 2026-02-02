import React, { useState } from "react";

function Verification({ setCurrentScreen }) {
  const [otp, setOtp] = useState(["", "", "", ""]);

  // Handle input for each OTP box
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^\d?$/.test(value)) { // allow only single digit
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // auto-focus next input
      if (value && index < 3) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput.focus();
      }
    }
  };

  const handleSend = () => {
    setCurrentScreen("reset"); // move to reset password
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card verification-card">
        <h2>Verification</h2>

        <div className="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e, index)}
            />
          ))}
        </div>
        <div className="otp-underline"></div>

        <div className="otp-text">
          <span>If you don’t receive a code </span>
          <span className="resend" onClick={() => setOtp(["", "", "", ""])}>Resend</span>
        </div>

        <button className="send-btn" onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default Verification;
