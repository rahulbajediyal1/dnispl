import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import Logo from '../Images/logo.png';

const HeaderContentWrapper = ({ children, className }) => (
  <div className={`container-max ${className || ''}`}>{children}</div>
);

const Header = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to toggle the mobile menu
  const toggleMenu = () => {
    // Toggling the main menu should also close dropdowns and reset their states
    if (isMenuOpen) {
      setIsServicesOpen(false);
      setIsCompanyOpen(false);
    }
    setIsMenuOpen(!isMenuOpen);
  };

  // Function to toggle dropdowns (used for mobile clicks)
  const toggleServicesDropdown = (e) => {
    e.preventDefault();
    setIsServicesOpen(!isServicesOpen);
    // Ensure company dropdown is closed when opening services dropdown
    setIsCompanyOpen(false);
  };
  const toggleCompanyDropdown = (e) => {
    e.preventDefault();
    setIsCompanyOpen(!isCompanyOpen);
    // Ensure services dropdown is closed when opening company dropdown
    setIsServicesOpen(false);
  };

  // Handlers for desktop (mouse events)
  const servicesMouseEnter = () => setIsServicesOpen(true);
  const servicesMouseLeave = () => setIsServicesOpen(false);
  const companyMouseEnter = () => setIsCompanyOpen(true);
  const companyMouseLeave = () => setIsCompanyOpen(false);

  // Helper function to close menu after navigation
  const closeMenuAndNavigate = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
    setIsCompanyOpen(false);
  }

  return (
    <>
      <header className="header">
        <HeaderContentWrapper className="header-content">
          {/* Logo Section */}
          <div className="logo">
            <Link to="/" onClick={closeMenuAndNavigate}>
              <img src={Logo} alt="DNISPL Logo" className="logo-img" />
            </Link>
          </div>

          {/* Hamburger Button */}
          <button className="hamburger" onClick={toggleMenu} aria-label="Toggle navigation menu">
            {isMenuOpen ? '✕' : '☰'}
          </button>

          {/* Navigation - Conditional class for mobile menu open */}
          <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
            <Link to="/" className="nav-link" onClick={closeMenuAndNavigate}>Home</Link>

            {/* Services Dropdown */}
            <div
              className="nav-item-dropdown"
              onMouseEnter={servicesMouseEnter} // Desktop handler
              onMouseLeave={servicesMouseLeave} >
              {/* Dropdown link: Uses onClick for mobile toggle, href for desktop */}
              <a
                href="#services"
                className={`nav-link dropdown-btn ${isServicesOpen ? 'active' : ''}`}
                onClick={e => {
                  // Only use mobile toggle logic if menu is open or screen is small
                  if (window.innerWidth <= 1024 || isMenuOpen) {
                    toggleServicesDropdown(e);
                  }
                }}
              >
                Services
                <span className={`arrow-icon ${isServicesOpen ? 'rotate' : ''}`}>▼</span>
              </a>

              {/* Renders only when state is open (fixed for desktop hover/mobile click) */}
              {isServicesOpen && (
                <div className="dropdown-menu services-menu">
                  <div className="dropdown-header">
                    <h3 className="dropdown-title">Explore All Services</h3>
                    <p className="dropdown-subtitle">Solutions Tailored to Your Business Needs</p>
                  </div>

                  <div className="dropdown-grid">
                    {[
                      { to: "/software-development", icon: "💻", title: "Software Development", desc: "Custom web & mobile solutions" },
                      { to: "/network-implementation", icon: "🌐", title: "Network Implementation", desc: "Active & Passive networking" },
                      { to: "/workforce-outsourcing", icon: "👥", title: "Workforce Outsourcing", desc: "Skilled IT staff augmentation" },
                      { to: "/business-solutions", icon: "🖥️", title: "IT Hardware", desc: "Procurement & Deployment" },
                      { to: "/regulatory-compliance", icon: "📋", title: "Compliance & Audit", desc: "Regulatory site inspections" },
                      { to: "/dc-passive-work", icon: "🔋", title: "DC Infrastructure", desc: "Data Center passive work" },
                    ].map(item => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="dropdown-card"
                        onClick={closeMenuAndNavigate} // Close menu on click
                      >
                        <div className="card-icon">{item.icon}</div>
                        <div className="card-info">
                          <span className="card-title">{item.title}</span>
                          <span className="card-desc">{item.desc}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/portfolio" className="nav-link" onClick={closeMenuAndNavigate}>Portfolio</Link>

           
            <div
              className="nav-item-dropdown"
              onMouseEnter={companyMouseEnter} 
              onMouseLeave={companyMouseLeave} 
            >
              <a
                href="#company"
                className={`nav-link dropdown-btn ${isCompanyOpen ? 'active' : ''}`}
                onClick={e => {
                  // Only use mobile toggle logic if menu is open or screen is small
                  if (window.innerWidth <= 1024 || isMenuOpen) {
                    toggleCompanyDropdown(e);
                  }
                }}
              >
                Company
                <span className={`arrow-icon ${isCompanyOpen ? 'rotate' : ''}`}>▼</span>
              </a>

              {/* Renders only when state is open (fixed for desktop hover/mobile click) */}
              {isCompanyOpen && (
                <div className="dropdown-menu company-menu">
                  {[
                    { to: "/about", title: "About Us", desc: "Our journey, values, and 200+ projects." },
                    { to: "/leadership", title: "Leadership Team", desc: "Meet the visionaries driving innovation." },
                    { to: "/work", title: "How We Work", desc: "Transparent, agile process." },
                    
                  ].map(item => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="company-item"
                      onClick={closeMenuAndNavigate} // Close menu on click
                    >
                      <div className="company-text">
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                      </div>
                      <span className="arrow-right">→</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/careers" className="nav-link" onClick={closeMenuAndNavigate}>Careers</Link>

            {/* Desktop CTA Button (will be hidden on mobile) */}
            <Link to="/form" className="btn-glow desktop-cta" onClick={closeMenuAndNavigate}>
              Start Your Project
            </Link>
          </nav>
        </HeaderContentWrapper>
      </header>

      {/* Mobile Fixed CTA Button (Outside of Header for fixed position) */}
      <Link to="/form" className="btn-glow mobile-fixed-cta">
        Start Your Project
      </Link>
    </>
  );
};

export default Header;