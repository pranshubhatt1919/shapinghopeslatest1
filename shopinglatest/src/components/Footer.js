import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3><i className="fas fa-heart"></i> Shaping Hopes</h3>
            <p>Your trusted partner in occupational therapy and rehabilitation services.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/reviews">Reviews</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul>
              <li><i className="fas fa-map-marker-alt"></i> 123 Wellness Way, Health City</li>
              <li><i className="fas fa-phone"></i> (555) 123-4567</li>
              <li><i className="fas fa-envelope"></i> info@drwellness.com</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Office Hours</h4>
            <ul>
              <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
              <li>Saturday: 9:00 AM - 2:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>
            <div className="footer-bottom">
              <p>&copy; 2024 Shaping Hopes. All rights reserved.</p>
            </div>
      </div>
    </footer>
  );
};

export default Footer;

