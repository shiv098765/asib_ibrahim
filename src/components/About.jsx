import React from 'react';
import './About.css';
import apple from '../assets/Apple.png';
import banana from '../assets/Banana.png';
import grapes from '../assets/Grapes.png';
import mango from '../assets/Mongo.png';
import pomogranates from '../assets/Pomogranates.png';
import { GiTreeBranch } from "react-icons/gi";
import { FaAppleAlt } from "react-icons/fa";
import { MdMonetizationOn } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-left">
            <div className="image-gallery">
              <div className="fresh-badge">100% FRESH 🍃</div>
              <div className="gallery-badge">Premium Quality Guaranteed</div>
              <div className="gallery-grid">
                <div className="gallery-item">
                  <img src={apple} alt="Apple" className="gallery-image" />
                  <span className="fruit-label">Apple</span>
                </div>
                <div className="gallery-item">
                  <img src={banana} alt="Banana" className="gallery-image" />
                  <span className="fruit-label">Banana</span>
                </div>
                <div className="gallery-item">
                  <img src={grapes} alt="Grapes" className="gallery-image" />
                  <span className="fruit-label">Grapes</span>
                </div>
                <div className="gallery-item">
                  <img src={mango} alt="Mango" className="gallery-image" />
                  <span className="fruit-label">Mango</span>
                </div>
                <div className="gallery-item">
                  <img src={pomogranates} alt="Pomegranate" className="gallery-image" />
                  <span className="fruit-label">Pomegranate</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-right">
            <div className="about-header">
              <span className="about-label">ABOUT US</span>
              <h2 className="about-title">Built on Trust, Grown with Passion</h2>
            </div>
            <p className="about-description">
              Asim Ibrahim & Co is a fruit trading and supply company dedicated to delivering high-quality fresh fruits to wholesalers, retailers, and trading partners across India.
            </p>
            <p className="about-description">
              The company focuses on sourcing fresh produce from trusted farms and suppliers, ensuring every product meets the highest standards of freshness and quality.
            </p>
            <p className="about-description">
              Built on principles of <strong>honesty</strong>, <strong>reliability</strong>, and <strong>long-term relationships</strong>, we aim to provide consistent supply and professional service to our customers.
            </p>
            <div className="feature-badges">
              <div className="badge-item">
                <span className="badge-icon"><GiTreeBranch /></span>
                <span className="badge-text">Trusted Farmers</span>
              </div>
              <div className="badge-item">
                <span className="badge-icon"><FaAppleAlt /></span>
                <span className="badge-text">Fresh Produce</span>
              </div>
              <div className="badge-item">
                <span className="badge-icon"><MdMonetizationOn /></span>
                <span className="badge-text">Fair Pricing</span>
              </div>
              <div className="badge-item">
                <span className="badge-icon"><FaLocationDot /></span>
                <span className="badge-text">India Based</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
