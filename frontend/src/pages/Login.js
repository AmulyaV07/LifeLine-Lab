import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiMail, FiShield } from 'react-icons/fi';
import { login, verifyOTP, resendOTP, clearError, clearOTPState } from '../store/slices/authSlice';
import toast from 'react-hot-toast';
import './Auth.css';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated, user, requireOTP, otpEmail } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(from);
      }
    }
  }, [isAuthenticated, user, navigate, from]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (requireOTP) {
      toast.success('OTP sent to your email!');
      setResendTimer(60);
    }
  }, [requireOTP]);

  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  // Cleanup OTP state when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearOTPState());
    };
  }, [dispatch]);

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtp(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    dispatch(login({ email }));
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    dispatch(verifyOTP({ email: otpEmail, otp }));
  };

  const handleResendOtp = () => {
    if (resendTimer > 0) return;
    dispatch(resendOTP(otpEmail));
    setResendTimer(60);
    toast.success('OTP resent to your email!');
  };

  const handleBackToLogin = () => {
    dispatch(clearOTPState());
    setOtp('');
  };

  // OTP Verification Screen
  if (requireOTP) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <motion.div 
            className="auth-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="auth-header">
              <Link to="/" className="auth-logo">
                <span className="logo-icon">🔬</span>
                <span className="logo-text">Life<span>Line</span> Lab</span>
              </Link>
              <h1>Verify OTP</h1>
              <p>Enter the 6-digit code sent to <strong>{otpEmail}</strong></p>
            </div>

            <form onSubmit={handleOtpSubmit} className="auth-form">
              <div className="form-group">
                <label>Enter OTP</label>
                <div className="input-group">
                  <FiShield />
                  <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={handleOtpChange}
                    maxLength={6}
                    autoFocus
                    style={{ letterSpacing: '8px', fontWeight: 'bold', fontSize: '18px', textAlign: 'center' }}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg auth-btn"
                disabled={loading || otp.length !== 6}
              >
                {loading ? 'Verifying...' : 'Verify & Login'}
              </button>

              <div className="otp-actions">
                <button 
                  type="button" 
                  className="resend-btn"
                  onClick={handleResendOtp}
                  disabled={resendTimer > 0 || loading}
                >
                  {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
                </button>
                <button 
                  type="button" 
                  className="back-btn"
                  onClick={handleBackToLogin}
                >
                  ← Change Email
                </button>
              </div>
            </form>
          </motion.div>

          <div className="auth-image">
            <div className="auth-image-content">
              <h2>Secure Login</h2>
              <p>We've sent a verification code to your email for added security</p>
              <div className="auth-features">
                <div className="auth-feature">✓ OTP Valid for 10 Minutes</div>
                <div className="auth-feature">✓ No Password Needed</div>
                <div className="auth-feature">✓ Secure Email Verification</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <motion.div 
          className="auth-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="auth-header">
            <Link to="/" className="auth-logo">
              <span className="logo-icon">🔬</span>
              <span className="logo-text">Life<span>Line</span> Lab</span>
            </Link>
            <h1>Welcome to Life Line Lab</h1>
            <p>Enter your email to receive a login OTP</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-group">
                <FiMail />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoFocus
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-lg auth-btn"
              disabled={loading}
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>

            <div className="otp-info">
              <p>📧 We'll send a 6-digit verification code to your email</p>
              <p>🔒 No password required - secure OTP login</p>
            </div>
          </form>

          <div className="auth-footer">
            <p>New user? Just enter your email and we'll create your account!</p>
          </div>
        </motion.div>

        <div className="auth-image">
          <div className="auth-image-content">
            <h2>Accurate Reports, Trusted Results</h2>
            <p>Book lab tests from the comfort of your home with free sample collection</p>
            <div className="auth-features">
              <div className="auth-feature">✓ 100+ Lab Tests</div>
              <div className="auth-feature">✓ Free Home Collection</div>
              <div className="auth-feature">✓ Reports in 24 Hours</div>
              <div className="auth-feature">✓ Passwordless Login</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
