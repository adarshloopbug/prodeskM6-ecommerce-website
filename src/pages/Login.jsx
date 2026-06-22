import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { loginAsGuest, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve previous page location or fallback to home
  const from = location.state?.from?.pathname || '/';

  // If already logged in, redirect immediately
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, from, navigate]);

  const handleGuestLogin = () => {
    loginAsGuest();
    navigate(from, { replace: true });
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-icon">👤</div>
        <h1 className="login-title">Guest Portal</h1>
        <p className="login-desc">
          To complete your purchase or access secure checkout areas, please log in as a Guest User. No registration is required.
        </p>

        <button className="btn-guest-login" onClick={handleGuestLogin}>
          Login as Guest
        </button>
      </div>
    </div>
  );
};

export default Login;
