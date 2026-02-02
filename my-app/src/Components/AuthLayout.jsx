import React, { useState } from 'react';
import './auth.css';
import Login from './Login';
import SignUp from './SignUp';
import ForgotPassword from './ForgotPassword';
import Verification from './Verification';
import ResetPassword from './ResetPassword';

function AuthLayout() {
  const [currentScreen, setCurrentScreen] = useState('login');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login': return <Login setCurrentScreen={setCurrentScreen} />;
      case 'signup': return <SignUp setCurrentScreen={setCurrentScreen} />;
      case 'forgot': return <ForgotPassword setCurrentScreen={setCurrentScreen} />;
      case 'verification': return <Verification setCurrentScreen={setCurrentScreen} />;
      case 'reset': return <ResetPassword setCurrentScreen={setCurrentScreen} />;
      default: return <Login setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    <div className="auth-wrapper">
      {renderScreen()}
    </div>
  );
}

export default AuthLayout;
