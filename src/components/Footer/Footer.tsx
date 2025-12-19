import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section">
            <div className="footer-brand">
              <span className="brand-icon">🏸</span>
              <h3>MLRIT Sports Hub</h3>
            </div>
            <p className="footer-description">
              Your gateway to sports excellence at MLR Institute of Technology. 
              Book facilities, find teammates, and participate in tournaments.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <span>📘</span>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <span>🐦</span>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <span>📷</span>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <span>💼</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/multi-sport-booking">Book Facilities</Link></li>
              <li><Link to="/tournaments">Tournaments</Link></li>
              <li><Link to="/team">Find Team</Link></li>
              <li><Link to="/rules">Rules & Regulations</Link></li>
            </ul>
          </div>

          {/* Sports */}
          <div className="footer-section">
            <h4>Sports Available</h4>
            <ul className="footer-links">
              <li><span className="sport-item">🏸 Badminton</span></li>
              <li><span className="sport-item">🎾 Tennis</span></li>
              <li><span className="sport-item">🏀 Basketball</span></li>
              <li><span className="sport-item">🏐 Volleyball</span></li>
              <li><span className="sport-item">🏏 Cricket</span></li>
              <li><span className="sport-item">⚽ Football</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Contact Information</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <p>MLR Institute of Technology</p>
                  <p>Dundigal, Hyderabad</p>
                  <p>Telangana 500043</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <p>sportsdesk@mlrit.ac.in</p>
                  <p>support@mlrit.ac.in</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <p>+91 XXXXXXXXXX</p>
                  <p>Emergency: +91 XXXXXXXXXX</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} MLRIT Sports Hub. All rights reserved.</p>
              <p>Made with ❤️ for MLRIT College Community</p>
            </div>
            <div className="footer-bottom-links">
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/rules">Privacy Policy</Link>
              <Link to="/rules">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;