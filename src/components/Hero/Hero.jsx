import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-particles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-icon">🏆</span>
          Top Real Estate Platform 2024
        </div>
        
        <h1>
          Simplifying Property <br />
          <span className="gradient-text">Buying, Selling,</span> <br />
          And Renting
        </h1>
        
        <p className="hero-description">
          Turning Real Estate Dreams Into Reality with our <br />
          expert guidance and exclusive property listings.
        </p>
        
        <div className="search-container">
          <div className="search-tabs">
            <button className="search-tab active">Buy</button>
            <button className="search-tab">Sell</button>
            <button className="search-tab">Rent</button>
          </div>
          
          <div className="search-input-group">
            <i className="fas fa-search"></i>
            <input 
              type="text" 
              placeholder="Search for properties, cities, or ZIP codes..." 
              aria-label="Search properties"
            />
            <button className="search-btn">
              Search Now <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
        
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">2.5K+</div>
            <div className="stat-label">Properties Sold</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">1.2K+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">98%</div>
            <div className="stat-label">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;