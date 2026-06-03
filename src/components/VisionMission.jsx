import React from 'react';
import './VisionMission.css';
import { FaEye } from "react-icons/fa";
import { SiTransmission } from "react-icons/si";
const VisionMission = () => {
  return (
    <section className="vision-mission" id="vision">
      <div className="vision-mission-container">
        <h2 className="vision-mission-title">Vision & Mission</h2>
        <p className="vision-mission-subtitle">OUR DIRECTION</p>
        
        <div className="vision-mission-grid">
          <div className="vision-card">
            <div className="vision-icon" style={{fontSize: '3rem',color:"orages"}}><FaEye /></div>
            <h3 className="vision-card-title">Our Vision</h3>
            <p className="vision-card-description">
              To become India's most trusted and reliable fresh fruit trading partner, 
              known for quality, integrity, and long-term relationships with farmers, 
              wholesalers, and retailers across the nation.
            </p>
          </div>
          
          <div className="mission-card">
            <div className="mission-icon" style={{fontSize: '3rem',color:"oranges"}}><SiTransmission /></div>
            <h3 className="mission-card-title">Our Mission</h3>
            <p className="mission-card-description">
              To deliver premium quality fresh fruits with consistent supply, fair pricing, 
              and exceptional service while building sustainable partnerships that benefit 
              all stakeholders in the fruit supply chain.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
