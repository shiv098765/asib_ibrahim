import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logo from '../assets/logo.png';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleSectionHighlight = () => {
      const sections = ['about', 'products', 'why-us', 'vision', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleSectionHighlight);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleSectionHighlight);
    };
  }, []);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-left">
          <div className="logo">
            <img src={logo} alt="Asim Ibrahim & Co Logo" className="logo-image" />
            <div className="logo-text-container">
              <h1 className="logo-text">Asim Ibrahim & Co</h1>
              <p className="logo-subtext">PREMIUM QUALITY FRUITS</p>
            </div>
          </div>
        </div>
        <div className="navbar-right">
          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            <span className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}></span>
          </button>
          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><a href="#about" onClick={(e) => handleScroll(e, 'about')} className={activeSection === 'about' ? 'active' : ''}>About</a></li>
            <li><a href="#products" onClick={(e) => handleScroll(e, 'products')} className={activeSection === 'products' ? 'active' : ''}>Products</a></li>
            <li><a href="#why-us" onClick={(e) => handleScroll(e, 'why-us')} className={activeSection === 'why-us' ? 'active' : ''}>Why Us</a></li>
            <li><a href="#vision" onClick={(e) => handleScroll(e, 'vision')} className={activeSection === 'vision' ? 'active' : ''}>Vision</a></li>
            <li><a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="contact-link-btn" style={{color: 'white',padding: '10px 20px'}}>{'  Contact Us  '}</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
