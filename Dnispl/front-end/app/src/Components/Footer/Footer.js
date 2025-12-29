import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import Logo from '../Images/logo.png'; // Import the logo here

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-glow"></div>

      <div className="footer-container">
        <div className="footer-top">
          
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="logo-section">
              {/* Replaced CSS Icon with Image Logo */}
              <img src={Logo} alt="DNISPL Logo" className="footer-logo-img" />
              
              
            </div>
            <p className="brand-desc">
              Empowering businesses with cutting-edge software solutions, 
              network implementation, and workforce strategies.
            </p>
            
            <div className="social-links">
              <a href="#instagram" className="social-btn instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#linkedin" className="social-btn linkedin" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#github" className="social-btn github" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
            </div>
          </div>

          {/* ... (Rest of the footer remains same) ... */}
          <div className="footer-links-wrapper">
            <div className="footer-column">
              <h4>Company</h4>
              <Link to="/about">About Us</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/blog">Blogs & News</Link>
              <Link to="/form">Contact Us</Link>
            </div>

            <div className="footer-column">
              <h4>Services</h4>
              <Link to="/software-development">Web Development</Link>
              <Link to="/network-implementation">Networking</Link>
              <Link to="/workforce-outsourcing">Outsourcing</Link>
              <Link to="/business-solutions">IT Consulting</Link>
            </div>

            <div className="footer-column">
              <h4>Legal</h4>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/cookies">Cookie Policy</Link>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Get the latest engineering insights and company updates.</p>
            <form className="subscribe-form">
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 DNISPL Pvt. Ltd. All rights reserved.</p>
          <div className="bottom-links">
             <span>Designed by ❤️ Rahul Bajediyal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;