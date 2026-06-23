import React, { useState } from 'react';
import { properties } from '../../data/properties';
import './PropertyListings.css';

const PropertyListings = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState(null);

  const filteredProperties = filter === 'all' 
    ? properties 
    : properties.filter(p => p.type === filter);

  return (
    <section className="property-listings" id="properties">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">EXPLORE</span>
          <h2 className="section-title">Explore Our Exclusive Property Listings</h2>
          <p className="section-subtitle">
            Browse through a curated selection of properties tailored to your needs. 
            Find your dream home, investment, or rental today.
          </p>
        </div>

        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Properties
          </button>
          <button 
            className={`filter-tab ${filter === 'For Sale' ? 'active' : ''}`}
            onClick={() => setFilter('For Sale')}
          >
            For Sale
          </button>
          <button 
            className={`filter-tab ${filter === 'For Rent' ? 'active' : ''}`}
            onClick={() => setFilter('For Rent')}
          >
            For Rent
          </button>
        </div>

        <div className="property-grid">
          {filteredProperties.map((property) => (
            <div 
              key={property.id} 
              className="property-card"
              onClick={() => setSelectedProperty(property)}
            >
              <div className="property-image">
                <img 
                  src={property.image} 
                  alt={property.title}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300/667eea/ffffff?text=Property';
                  }}
                />
                {property.featured && (
                  <span className="featured-badge">Featured</span>
                )}
                <span className="property-type">{property.type}</span>
              </div>
              
              <div className="property-details">
                <h3>{property.title}</h3>
                <p className="property-location">
                  <i className="fas fa-map-marker-alt"></i> {property.location}
                </p>
                <p className="property-price">{property.price}</p>
                
                <div className="property-features">
                  <span>
                    <i className="fas fa-bed"></i> {property.bedrooms} Beds
                  </span>
                  <span>
                    <i className="fas fa-bath"></i> {property.bathrooms} Baths
                  </span>
                  <span>
                    <i className="fas fa-ruler-combined"></i> {property.area}
                  </span>
                </div>
                
                <button className="view-property-btn">
                  View Details <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-container">
          <button className="view-all-btn">
            View All Properties <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>

      {/* Property Modal */}
      {selectedProperty && (
        <div className="property-modal" onClick={() => setSelectedProperty(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProperty(null)}>
              <i className="fas fa-times"></i>
            </button>
            <div className="modal-image">
              <img 
                src={selectedProperty.image} 
                alt={selectedProperty.title}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x400/667eea/ffffff?text=Property';
                }}
              />
            </div>
            <div className="modal-details">
              <h2>{selectedProperty.title}</h2>
              <p className="modal-price">{selectedProperty.price}</p>
              <p className="modal-location">
                <i className="fas fa-map-marker-alt"></i> {selectedProperty.location}
              </p>
              <p className="modal-description">{selectedProperty.description}</p>
              <div className="modal-features">
                <span>🛏 {selectedProperty.bedrooms} Bedrooms</span>
                <span>🛁 {selectedProperty.bathrooms} Bathrooms</span>
                <span>📐 {selectedProperty.area}</span>
              </div>
              <button className="contact-agent-btn">
                Contact Agent <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PropertyListings;