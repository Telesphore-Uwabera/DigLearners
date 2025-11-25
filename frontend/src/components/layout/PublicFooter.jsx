import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../icons/Icon';
import './PublicFooter.css';

const PublicFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="public-footer">
      <div className="public-footer-container">
        {/* Main Footer Content */}
        <div className="public-footer-main">
          {/* Brand Section */}
          <div className="public-footer-brand">
            <div className="public-footer-logo">
              <h3>DigLearners</h3>
              <p className="public-footer-tagline">
                Empowering digital literacy in Rwanda
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="public-footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/enroll">Register</Link></li>
            </ul>
          </div>

          {/* Learning Modules */}
          <div className="public-footer-links">
            <h4>Learning Modules</h4>
            <ul>
              <li><a href="#typing">Typing Skills</a></li>
              <li><a href="#browsing">Safe Browsing</a></li>
              <li><a href="#coding">Block Coding</a></li>
              <li><a href="#digital">Digital Literacy</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="public-footer-links">
            <h4>Support</h4>
            <ul>
              <li><Link to="/help">Help Center</Link></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/cookies">Cookies Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="public-footer-contact">
            <h4>Contact</h4>
            <div className="public-contact-info">
              <div className="public-contact-item">
                <span className="public-contact-icon">
                  <Icon name="email" size={16} />
                </span>
                <span>info@diglearners.rw</span>
              </div>
              <div className="public-contact-item">
                <span className="public-contact-icon">
                  <Icon name="phone" size={16} />
                </span>
                <span>+250785043355</span>
              </div>
              <div className="public-contact-item">
                <span className="public-contact-icon">
                  <Icon name="location" size={16} />
                </span>
                <span>Kigali, Rwanda</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="public-footer-bottom">
          <div className="public-footer-bottom-content">
            <p className="public-copyright">
              &copy; {currentYear} DigLearners. All rights reserved.
            </p>
            <div className="public-footer-bottom-links">
              <Link to="/terms">Terms</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
          <div className="public-footer-developer">
            <p className="public-developer-credit">
              Developed by{' '}
              <a 
                href="https://uwaberatelesphore.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="public-developer-link"
              >
                Telesphore Uwabera
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
