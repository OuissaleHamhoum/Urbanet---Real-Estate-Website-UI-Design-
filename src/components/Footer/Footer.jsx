import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = 2025;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to Urbanet updates!");
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Column 1: Brand & Teaser */}
          <div className="footer-section brand-column">
            <div className="footer-logo">
            <img 
            src={`${process.env.PUBLIC_URL}/assets/images/brand-logo.png`} 
            alt="Urbanet Logo" 
            className="footer-logo-img"
          />
            </div>
            <p className="footer-description">
              Helping You Find the Perfect Home, Every Step of the Way.
            </p>
          </div>

          {/* Column 2: Listing Properties */}
          <div className="footer-section">
            <h4>Listing Properties</h4>
            <ul>
              <li><Link to="/listings">Apartment</Link></li>
              <li><Link to="/listings">Houses</Link></li>
              <li><Link to="/listings">Villa</Link></li>
              <li><Link to="/listings">Penthouse</Link></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#/help">Help Center</a></li>
              <li><a href="#/faq">FAQs</a></li>
              <li><a href="#/contact">Contact Support</a></li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#/privacy">Privacy Policy</a></li>
              <li><a href="#/terms">Terms of Service</a></li>
            </ul>
          </div>

          {/* Column 5: Subscribe */}
          <div className="footer-section subscribe-column">
            <h4>Subscribe for Updates</h4>
            <p className="subscribe-description">
              Get the latest news and updates directly in your inbox.
            </p>
            <form className="subscribe-form" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required 
                className="subscribe-input"
              />
              <button type="submit" className="subscribe-btn">
                Send
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            {currentYear} Urbanet. All rights reserved.
          </p>
          <div className="footer-social-links">
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;