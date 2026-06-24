import React from 'react';
import './Partners.css';

const Partners = () => {
  const logos = [
    "/assets/images/logoipsum.png",
    "/assets/images/logo 2.png",
    "/assets/images/logo ipsum.png",
    "/assets/images/logo.png",
    "/assets/images/logoipsum.png"
  ];

  return (
    <section className="partners-section">
      <div className="partners-container">
        <div className="partners-grid">
          {logos.map((logo, index) => (
            <div key={index} className="partner-logo-item">
              <img 
                src={logo} 
                alt={`Partner ${index + 1}`} 
                onError={(e) => {
                  e.target.style.display = 'none'; // hide broken images if any
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
