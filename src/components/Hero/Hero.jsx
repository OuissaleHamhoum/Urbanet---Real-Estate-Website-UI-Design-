import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();

  const handleExploreListings = () => {
    navigate('/listings');
  };

  return (
    <section className="hero-section">
      <div className="hero-background-wrapper" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/assets/images/Home%201.png)` }}>
        <div className="hero-gradient-overlay"></div>
        <div className="hero-inner-container">
          <div className="hero-left-content">
            <h1>
              <em>Simplifying</em> Property <br />
              Buying, Selling, And Renting
            </h1>
            <p className="hero-subtext">
              Your life evolves, and your home should too. We design flexible living spaces that adapt to your current needs, ensuring comfort, functionality, and style at every stage of life.
            </p>
            
            <button className="explore-listings-btn" onClick={handleExploreListings}>
              Explore Listings
            </button>

            <div className="hero-social-proof">
              <div className="avatar-group">
                <img src="/assets/images/Personne 1.png" alt="Client 1" className="proof-avatar" />
                <img src="/assets/images/Personne 2.png" alt="Client 2" className="proof-avatar" />
                <img src="/assets/images/Personne 3.png" alt="Client 3" className="proof-avatar" />
              </div>
              <div className="proof-text">
                <span className="proof-number">50K+</span>
                <span className="proof-label">Happy Clients</span>
              </div>
            </div>
          </div>

          <div className="hero-right-content">
            {/* Floating property card */}
            <div className="floating-property-card">
              <div className="card-header-info">
                <div className="house-icon-wrapper">
                  <span className="house-emoji">🏠</span>
                </div>
                <div className="header-text-block">
                  <span className="floating-title">Modern Family Home</span>
                  <span className="floating-location">1234 Maple Avenue, Greenfield, TX</span>
                </div>
              </div>
              <button className="view-detail-btn" onClick={() => navigate('/listings')}>
                View Detail
              </button>
            </div>

            {/* Slider Navigation Arrows at the bottom right */}
            <div className="hero-slider-nav">
              <button className="nav-arrow-btn left" aria-label="Previous image">
                <span>&larr;</span>
              </button>
              <button className="nav-arrow-btn right" aria-label="Next image">
                <span>&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;