import React from 'react';
import './WhyChooseUs.css';
import { Md6FtApart } from "react-icons/md";
import { PiStarThin } from "react-icons/pi";
import { FaSearch } from "react-icons/fa";
import { MdMonetizationOn } from "react-icons/md";


const features = [
  {
    id: 1,
    icon: <Md6FtApart /> ,
    title: 'Reliable Supplier Network',
    description: 'We maintain strong relationships with trusted farmers and suppliers to ensure consistent availability of fresh produce year-round.'
  },
  {
    id: 2,
    icon: <PiStarThin />,
    title: 'Premium Quality Products',
    description: 'Our fruits are selected and handled with care to ensure customers receive only the highest-quality products every time.'
  },
  {
    id: 3,
    icon: <FaSearch />,
    title: 'Transparent Business Practices',
    description: 'We believe in honest dealings and building long-term relationships with all our business partners and customers.'
  },
  {
    id: 4,
    icon: <MdMonetizationOn />,
    title: 'Competitive Pricing',
    description: 'Our efficient sourcing and lean operations allow us to offer competitive market prices without compromising on quality.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us" id="why-us">
      <div className="why-choose-us-container">
        <h2 className="why-choose-us-title">Why Businesses Trust Asim Ibrahim & Co</h2>
        <p className="why-choose-us-subtitle">
          Reliable sourcing, quality assurance, and transparent business practices — all in one trusted partner.
        </p>
        
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
