import React from 'react';
import './Hero.css';
import logo from '../assets/logo.png';
// import { CiShoppingBasket } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";
import { Md6FtApart } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

import { CiShoppingBasket } from "react-icons/ci";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-logo">
          {/* <img src={logo} alt="Asim Ibrahim & Co Logo" className="hero-logo-image" /> */}
        </div>
        
        <div className="hero-badge">Fresh Fruit Traders - India</div>
        
        <h1 className="hero-title">
          Premium Quality <br /> <span className="highlight">Fresh Fruits</span> <br /> You Can Trust
        </h1>
        
        <p className="hero-description">
          Asim Ibrahim & Co - delivering the finest fresh fruits to wholesalers, retailers 
          and trading partners across India with honesty & reliability.
        </p>
        
        <div className="hero-buttons">
          <button className="btn-primary">
            <span className="btn-icon" style={{color:'white',fontSize: '24px',marginTop: '8px'}}><CiShoppingBasket /></span>
              Explore Products</button>
          <button className="btn-secondary">
            <span className="btn-icon" style={{color:'green',marginRight: '10px'}}><FaPhoneAlt /></span>
            Get In Touch
          </button>
        </div>
        
        <div className="hero-features">
          <div className="feature-card">
            <div className="feature-icon"></div>
            <div className="feature-content">
              <span className="feature-number" style={{fontSize: '40px' ,color: 'green'}}>5+</span>
              <span className="feature-label">Fruit Varieties</span>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon"></div>
            <div className="feature-content">
              <span className="feature-number" style={{fontSize: '40px',color:'green'}}>100%</span>
              <span className="feature-label">Fresh & Quality</span>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{color:'green'}}> <Md6FtApart /> </div>
            <div className="feature-content">
              <span className="feature-label">Trusted Partnerships</span>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FaLocationDot /></div>
            <div className="feature-content">
              <span className="feature-label">India Based</span>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <span className="scroll-text">SCROLL</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
