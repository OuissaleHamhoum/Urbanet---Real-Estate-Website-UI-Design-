import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🏡</span>
              <span className="logo-text">Urbanet</span>
            </div>
            <p className="footer-description">
              Turning Real Estate Dreams Into Reality. 
              Your trusted partner in property buying, selling, and renting.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-icon" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="#" className="social-icon" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home"><i className="fas fa-chevron-right"></i> Home</a></li>
              <li><a href="#properties"><i className="fas fa-chevron-right"></i> Properties</a></li>
              <li><a href="#services"><i className="fas fa-chevron-right"></i> Services</a></li>
              <li><a href="#testimonials"><i className="fas fa-chevron-right"></i> Testimonials</a></li>
              <li><a href="#contact"><i className="fas fa-chevron-right"></i> Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Services</h4>
            <ul>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Buy a Property</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Sell a Property</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Rent a Property</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Property Management</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Real Estate Consulting</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p><i className="fas fa-map-marker-alt"></i> 123 Real Estate Ave, NY 10001</p>
              <p><i className="fas fa-phone"></i> (555) 123-4567</p>
              <p><i className="fas fa-envelope"></i> info@urbanet.com</p>
              <p><i className="fas fa-clock"></i> Mon - Fri: 9:00 AM - 6:00 PM</p>
            </div>
            
            <div className="newsletter">
              <h5>Subscribe to Our Newsletter</h5>
              <div className="newsletter-input">
                <input type="email" placeholder="Enter your email" />
                <button aria-label="Subscribe">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Urbanet. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <span>|</span>
            <a href="#">Terms of Service</a>
            <span>|</span>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;