import React from 'react';
import './CTABanner.css';

const CTABanner = ({ title, subtitle, buttonText, onButtonClick, bgImage, layout = "centered" }) => {
  return (
    <div 
      className={`cta-banner ${layout}-layout`}
      style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url(${bgImage})` }}
    >
      <div className="cta-container">
        {layout === "split" ? (
          <div className="cta-split-wrapper">
            <div className="cta-left">
              <h2 className="cta-title">{title}</h2>
            </div>
            <div className="cta-right">
              {subtitle && <p className="cta-subtitle">{subtitle}</p>}
              <button className="cta-btn" onClick={onButtonClick}>
                {buttonText}
              </button>
            </div>
          </div>
        ) : (
          <div className="cta-centered-wrapper">
            <h2 className="cta-title">{title}</h2>
            {subtitle && <p className="cta-subtitle">{subtitle}</p>}
            <button className="cta-btn" onClick={onButtonClick}>
              {buttonText}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CTABanner;
