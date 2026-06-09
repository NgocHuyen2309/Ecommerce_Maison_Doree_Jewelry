import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className={`site-header ${isScrolled ? 'scrolled' : ''}`} id="header">
        <div className="container">
          <div className="header-inner">
            <Link to="/" className="logo">Maison <span>Dorée</span></Link>
            
            <nav className="nav-main hidden md:flex items-center gap-10">
              <a href="/#collections">Collections</a>
              <a href="/#story">Our Story</a>
              <Link to="/Templates">Templates</Link>
              <a href="/#contact">Visit Us</a>
              <a href="/#contact" className="nav-cta">Book Appointment</a>
            </nav>
            
            <button 
              className="menu-toggle flex md:hidden" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
      
      {/* Mobile Navigation */}
      <div 
        className={`mobile-overlay ${isMobileMenuOpen ? 'active' : ''}`} 
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>
      <nav className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
        <button 
          className="mobile-nav-close" 
          onClick={() => setIsMobileMenuOpen(false)}
        >
          ×
        </button>
        <ul className="mobile-nav-links">
          <li><a href="/#collections" onClick={() => setIsMobileMenuOpen(false)}>Collections</a></li>
          <li><a href="/#story" onClick={() => setIsMobileMenuOpen(false)}>Our Story</a></li>
          <li><Link to="/Templates" onClick={() => setIsMobileMenuOpen(false)}>Templates</Link></li>
          <li><a href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>Visit Us</a></li>
        </ul>
        <div className="mobile-nav-cta">
          <a href="#contact" className="btn-primary" onClick={() => setIsMobileMenuOpen(false)}>
            Book Appointment
          </a>
        </div>
      </nav>
    </>
  );
};

export default Header;
