import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaHeart,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container container">
        {/* Footer Top */}
        <div className="footer-top">
          {/* Company Info */}
          <div className="footer-column">
            <div className="footer-logo">
              <FaHeart className="footer-logo-icon" />
              <span className="footer-logo-text">PairUp</span>
            </div>
            <p className="footer-tagline">
              Find your perfect match with PairUp - Where meaningful connections begin.
            </p>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <FaEnvelope className="contact-icon" />
                <a href="mailto:connect@pairup.com" className="hover:underline">
                  connect@pairup.com
                </a>
              </div>
              <div className="footer-contact-item">
                <FaPhone className="contact-icon" />
                <a href="tel:+1234567890" className="hover:underline">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="footer-contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <span>456 Match Lane, Partner City, PC 12345</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/browse-profiles">Find Matches</Link>
              </li>
              <li>
                <Link to="/success-stories">Success Stories</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Our Company */}
          <div className="footer-column">
            <h4 className="footer-title">Our Company</h4>
            <ul className="footer-links">
              <li>
                <Link to="/how-it-works">How It Works</Link>
              </li>
              <li>
                <Link to="/membership">Membership Plans</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/careers">Careers</Link>
              </li>
              <li>
                <Link to="/press">Press</Link>
              </li>
              <li>
                <Link to="/partners">Partners</Link>
              </li>
            </ul>
          </div>

          {/* Legal & Safety */}
          <div className="footer-column">
            <h4 className="footer-title">Legal & Safety</h4>
            <ul className="footer-links">
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-of-service">Terms of Service</Link>
              </li>
              <li>
                <Link to="/cookie-policy">Cookie Policy</Link>
              </li>
              <li>
                <Link to="/safety-tips">Safety Tips</Link>
              </li>
              <li>
                <Link to="/community-guidelines">Community Guidelines</Link>
              </li>
              <li>
                <Link to="/report-abuse">Report Abuse</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          {/* Social Media */}
          <div className="footer-social">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FaTwitter />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FaInstagram />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FaYoutube />
            </a>
          </div>

          {/* Copyright */}
          <div className="footer-copyright">
            <p>© {currentYear} Pair Up. All rights reserved.</p>
            <p className="footer-love">
              Made with <FaHeart className="heart-icon" /> for connecting hearts
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
