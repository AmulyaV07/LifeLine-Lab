import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiUser, FiShoppingCart, FiLogOut, FiGrid, FiChevronDown, FiPhone, FiMail } from 'react-icons/fi';
import { FaHeartbeat, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { logout } from '../../store/slices/authSlice';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setShowDropdown(false);
  };

  return (
    <>
    {/* Top Contact Bar */}
    <div className="top-contact-bar">
      <div className="container top-bar-content">
        <div className="top-bar-left">
          <a href="tel:+918685075755" className="top-bar-item">
            <FiPhone /> +91 8685075755
          </a>
          <a href="mailto:lifeline0795@gmail.com" className="top-bar-item">
            <FiMail /> lifeline0795@gmail.com
          </a>
        </div>
        <div className="top-bar-right">
          <a href="https://wa.me/918685075755" target="_blank" rel="noopener noreferrer" className="top-bar-social whatsapp">
            <FaWhatsapp />
          </a>
          <a href="https://www.facebook.com/profile.php?id=61564140561423" target="_blank" rel="noopener noreferrer" className="top-bar-social facebook">
            <FaFacebookF />
          </a>
          <Link to="/contact" className="top-bar-cta">Contact Us</Link>
        </div>
      </div>
    </div>
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="logo">
          <FaHeartbeat className="logo-icon" />
          <span>Life Line <strong>Lab</strong></span>
        </Link>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/tests" className="nav-link" onClick={() => setIsOpen(false)}>Tests</Link>
          <Link to="/about" className="nav-link" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" className="nav-link" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="cart-btn">
            <FiShoppingCart />
            {items.length > 0 && <span className="cart-count">{items.length}</span>}
          </Link>

          {isAuthenticated ? (
            <div className="user-menu" onMouseEnter={() => setShowDropdown(true)} onMouseLeave={() => setShowDropdown(false)}>
              <button className="user-btn">
                <div className="user-avatar">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span className="user-name">{user?.name?.split(' ')[0]}</span>
                <FiChevronDown />
              </button>

              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    className="dropdown-menu"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {user?.role === 'admin' ? (
                      <>
                        <Link to="/admin" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                          <FiGrid /> Admin Dashboard
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link to="/dashboard" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                          <FiGrid /> Dashboard
                        </Link>
                      </>
                    )}
                    <Link to="/dashboard/profile" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                      <FiUser /> My Profile
                    </Link>
                    <button className="dropdown-item logout" onClick={handleLogout}>
                      <FiLogOut /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}

          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </nav>
    </>
  );
};

export default Navbar;
