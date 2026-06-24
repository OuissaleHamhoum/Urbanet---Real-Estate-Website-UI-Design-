import React from 'react';
import './WhatWeOffer.css';

const WhatWeOffer = () => {
  const offers = [
    {
      title: "Property Buying",
      description: "Find your dream home from our extensive listings of verified properties.",
      image: "/assets/images/1.png"
    },
    {
      title: "Property Selling",
      description: "Sell your property quickly and efficiently with our market expertise.",
      image: "/assets/images/2.png"
    },
    {
      title: "Property Renting",
      description: "Explore the best rental options that suit your lifestyle and budget.",
      image: "/assets/images/Image 3.png"
    },
    {
      title: "Real Estate Consulting",
      description: "Get professional advice to make informed property.",
      image: "/assets/images/Image 4.jpeg"
    }
  ];

  return (
    <section className="what-we-offer-section">
      <div className="offer-container">
        <div className="offer-header">
          <h2 className="offer-title">What We Offer</h2>
          <p className="offer-subtitle">
            We are redefining real estate with innovation and excellence.
          </p>
        </div>

        <div className="offer-grid">
          {offers.map((offer, index) => {
            const imageUrl = offer.image.startsWith('http') || offer.image.startsWith('data:')
              ? offer.image
              : `${process.env.PUBLIC_URL}${offer.image}`;
            return (
              <div 
                key={index} 
                className="offer-card"
                style={{ backgroundImage: `url("${imageUrl}")` }}
              >
                <div className="offer-card-overlay">
                  <div className="offer-card-content">
                    <h3>{offer.title}</h3>
                    <p>{offer.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
