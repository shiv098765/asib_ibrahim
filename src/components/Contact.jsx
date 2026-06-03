import React from 'react';
import './Contact.css';
import logo from '../assets/logo.png';
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaLeaf } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2 className="contact-title">Let's Work Together</h2>
        <p className="contact-description">
          Ready to source premium quality fruits? Get in touch and let's build a lasting business relationship.
        </p>
        
        <div className="contact-grid">
          <div className="contact-form-card">
            <h3 className="contact-form-title">Send us a Message</h3>
            <form className="contact-form">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Enter your name" className="form-input" />
              </div>
              <div className="form-group">
                <label>Your Email</label>
                <input type="email" placeholder="Enter your email" className="form-input" />
              </div>
              <div className="form-group">
                <label>Your Phone</label>
                <input type="tel" placeholder="Enter your phone number" className="form-input" />
              </div>
              <div className="form-group">
                <label>Your Message</label>
                <textarea placeholder="Enter your message" className="form-textarea" rows="4"></textarea>
              </div>
              <button type="submit" className="form-submit-btn">Send Message</button>
            </form>
          </div>
          
          <div className="contact-card">
            <div className="contact-icon"><FaMapMarkerAlt /></div>
            <h3 className="contact-card-title">Contact Information</h3>
            <p className="contact-card-info">35/2 New Fruit Market, Naroda Road, Ahmedabad - 380025</p>
            <div className="contact-details">
              <p><FaPhoneAlt /> +91 9825072389</p>
              <p><MdEmail /> ibrahim@asimibrahim.in</p>
            </div>
            <div className="map-container">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=35/2+New+Fruit+Market+Naroda+Road+Ahmedabad+380025"
                target="_blank"
                rel="noopener noreferrer"
                className="map-link"
              >
                <iframe
                  src="https://www.google.com/maps?q=35/2+New+Fruit+Market+Naroda+Road+Ahmedabad+380025&output=embed"
                  width="100%"
                  height="300"
                  style={{border: 0, borderRadius: '8px', pointerEvents: 'none'}}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps - Asim Ibrahim & Co Location"
                ></iframe>
              </a>
            </div>
          </div>
        </div>
      </div>

        <footer className="footer">
          <div className="footer-top">
            <div className="footer-content">
              <div className="footer-section">
                <div className="footer-logo-wrapper">
                  <img src={logo} alt="Asim Ibrahim & Co Logo" className="footer-logo-image" />
                  <div className="footer-brand">
                    <h3 className="footer-logo-text">Asim Ibrahim & Co</h3>
                    <div className="footer-tagline-wrapper">
                      <FaLeaf className="footer-leaf-icon" />
                      <span className="footer-tagline">FRESH FRUIT TRADERS</span>
                      <FaLeaf className="footer-leaf-icon" />
                    </div>
                  </div>
                </div>
                <p className="footer-description">
                  Your trusted partner for premium quality fruits. We source directly from farmers across India to deliver freshness to your business.
                </p>
                <div className="footer-social">
                  <a href="#" className="social-icon"><FaFacebookF /></a>
                  <a href="#" className="social-icon"><FaInstagram /></a>
                  <a href="#" className="social-icon"><FaTwitter /></a>
                  <a href="#" className="social-icon"><FaLinkedinIn /></a>
                  <a href="#" className="social-icon"><FaWhatsapp /></a>
                </div>
              </div>

              <div className="footer-section">
                <h4 className="footer-section-title">Quick Links</h4>
                <ul className="footer-links">
                  <li><a href="#about">About Us</a></li>
                  <li><a href="#products">Our Products</a></li>
                  <li><a href="#why-us">Why Choose Us</a></li>
                  <li><a href="#vision">Our Vision</a></li>
                  <li><a href="#contact">Contact Us</a></li>
                </ul>
              </div>

              <div className="footer-section">
                <h4 className="footer-section-title">Contact Info</h4>
                <ul className="footer-contact">
                  <li>
                    <span className="contact-icon-wrapper"><FaMapMarkerAlt /></span>
                    <div className="contact-text">
                      <strong>Address</strong>
                      <span>35/2 New Fruit Market, Naroda Road, Ahmedabad - 380025</span>
                    </div>
                  </li>
                  <li>
                    <span className="contact-icon-wrapper"><FaPhoneAlt /></span>
                    <div className="contact-text">
                      <strong>Phone</strong>
                      <span>+91 9825072389</span>
                    </div>
                  </li>
                  <li>
                    <span className="contact-icon-wrapper"><MdEmail /></span>
                    <div className="contact-text">
                      <strong>Email</strong>
                      <span>ibrahim@asimibrahim.in</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="footer-copyright">© 2026 Asim Ibrahim & Co. All rights reserved. Made with  in India</p>
              <div className="footer-bottom-links">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookie Policy</a>
              </div>
            </div>
          </div>
        </footer>
    </section>
  );
};

export default Contact;
