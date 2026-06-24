import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { properties } from '../../data/properties';
import { FaBath, FaBed, FaRulerCombined, FaTimes } from 'react-icons/fa';
import './PropertyListings.css';

const PropertyListings = ({ limit = null, initialType = "All" }) => {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const navigate = useNavigate();

  // Filter conditions for the home page (if any) or simple slice
  const displayProperties = limit ? properties.slice(0, limit) : properties;

  const handleCardClick = (property) => {
    setSelectedProperty(property);
  };

  const handleCloseModal = (e) => {
    e.stopPropagation();
    setSelectedProperty(null);
  };

  return (
    <div className="property-listings-wrapper">
      <div className="property-grid">
        {displayProperties.map((property) => (
          <div 
            key={property.id} 
            className="property-card"
            onClick={() => handleCardClick(property)}
          >
            <div className="property-image-container">
              <img 
                src={property.image} 
                alt={property.title}
                loading="lazy"
                className="property-card-img"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x300/1e293b/ffffff?text=Property';
                }}
              />
              <div className="property-badges">
                <span className="badge building-type-badge">{property.buildingType}</span>
                <span className="badge service-type-badge">{property.serviceType}</span>
              </div>
            </div>
            
            <div className="property-card-details">
              <div className="title-price-row">
                <h3 className="property-card-title">{property.title}</h3>
                <span className="property-card-price">{property.price}</span>
              </div>
              <p className="property-card-desc">{property.description}</p>
              
              <div className="property-card-features">
                <span className="feature-item">
                  <FaBath className="feature-icon" /> {property.bathrooms} Bathroom{property.bathrooms > 1 ? 's' : ''}
                </span>
                <span className="feature-item">
                  <FaBed className="feature-icon" /> {property.bedrooms} Bedroom{property.bedrooms > 1 ? 's' : ''}
                </span>
                <span className="feature-item">
                  <FaRulerCombined className="feature-icon" /> {property.area}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {limit && (
        <div className="view-more-container">
          <button className="view-more-btn" onClick={() => navigate('/listings')}>
            View More
          </button>
        </div>
      )}

      {/* Property Modal */}
      {selectedProperty && (
        <div className="property-modal-overlay" onClick={handleCloseModal}>
          <div className="property-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleCloseModal} aria-label="Close modal">
              <FaTimes />
            </button>
            <div className="modal-grid">
              <div className="modal-image-wrapper">
                <img 
                  src={selectedProperty.image} 
                  alt={selectedProperty.title}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x500/1e293b/ffffff?text=Property';
                  }}
                />
              </div>
              <div className="modal-info-wrapper">
                <div className="modal-header">
                  <span className="modal-badge">{selectedProperty.buildingType}</span>
                  <span className="modal-badge">{selectedProperty.serviceType}</span>
                  <h2>{selectedProperty.title}</h2>
                  <p className="modal-price">{selectedProperty.price}</p>
                </div>
                <div className="modal-details-bar">
                  <span className="modal-detail-item">🛏 {selectedProperty.bedrooms} Bedrooms</span>
                  <span className="modal-detail-item">🛁 {selectedProperty.bathrooms} Bathrooms</span>
                  <span className="modal-detail-item">📐 {selectedProperty.area}</span>
                  <span className="modal-detail-item">📍 {selectedProperty.location}</span>
                </div>
                <p className="modal-description">{selectedProperty.description}</p>
                <button className="modal-action-btn" onClick={() => alert("Connecting with an agent...")}>
                  Contact Agent
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyListings;