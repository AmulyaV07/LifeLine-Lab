import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeartbeat, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { FiMail, FiPhone } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" className="footer-logo">
              <FaHeartbeat />
              <span>Life Line <strong>Lab</strong></span>
            </Link>
            <p>Your trusted partner in health diagnostics. We provide accurate, timely, and affordable lab testing services with home collection facility.</p>
            <div className="social-links">
              <a href="https://www.facebook.com/profile.php?id=61564140561423" target="_blank" rel="noopener noreferrer" className="social-link"><FaFacebookF /></a>
              <a href="https://wa.me/918685075755" target="_blank" rel="noopener noreferrer" className="social-link whatsapp-link"><FaWhatsapp /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/tests">All Tests</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Popular Tests</h4>
            <ul>
              <li><Link to="/tests?category=cbc">CBC Tests</Link></li>
              <li><Link to="/tests?category=diabetes">Diabetes Tests</Link></li>
              <li><Link to="/tests?category=thyroid">Thyroid Profile</Link></li>
              <li><Link to="/tests?category=package">Health Packages</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <FiPhone />
              <a href="tel:+918685075755">+91 8685075755</a>
            </div>
            <div className="contact-item">
              <FiMail />
              <a href="mailto:lifeline0795@gmail.com">lifeline0795@gmail.com</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Life Line Lab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
