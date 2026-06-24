import React from 'react';
import './TeaserVideo.css';

const TeaserVideo = () => {
  const handlePlayVideo = () => {
    alert("Playing the Urbanet brand story video...");
  };

  return (
    <section className="teaser-video-section">
      <div className="teaser-container">
        <div className="teaser-header">
          <h2 className="teaser-title">Connecting People With <br />Perfect Properties</h2>
          <p className="teaser-description">
            Urbanet is a leading real estate platform dedicated to connecting buyers, sellers, and renters with their perfect property.
          </p>
        </div>
        
        <div className="teaser-video-wrapper" onClick={handlePlayVideo}>
          <img 
            src="/assets/images/Image-video.png" 
            alt="Perfect Property Teaser" 
            className="teaser-video-image" 
          />
          <div className="teaser-play-overlay">
            <div className="play-button-icon">
              <span className="play-arrow">&#9658;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeaserVideo;
