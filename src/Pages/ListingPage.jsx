import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import CTABanner from '../components/Common/CTABanner';
import Footer from '../components/Footer/Footer';
import { properties } from '../data/properties';
import { FaBath, FaBed, FaRulerCombined, FaTimes, FaChevronDown } from 'react-icons/fa';
import './ListingPage.css';

/* ── Filter Bar ── */
const FilterBar = ({ filters, onChange }) => {
  const buildingTypes = ['All type', 'Houses', 'Villa', 'Apartment', 'Penthouse'];
  const serviceTypes  = ['All type', 'For Sale', 'For Rent'];
  const priceRanges   = ['50,000 - $150,000', '$150,000 - $500,000', '$500,000 - $1,000,000', '$1,000,000+', 'All price'];
  const locations     = ['All location', 'Jakarta, Indonesia', 'Beverly Hills, CA', 'Downtown, LA', 'Malibu, CA', 'Pasadena, CA', 'Irvine, CA'];

  const SelectField = ({ label, name, options }) => (
    <div className="filter-field">
      <label className="filter-label">{label}</label>
      <div className="filter-select-wrapper">
        <select
          className="filter-select"
          value={filters[name]}
          onChange={(e) => onChange(name, e.target.value)}
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <FaChevronDown className="select-chevron" />
      </div>
    </div>
  );

  return (
    <div className="filter-bar">
      <SelectField label="Building Type" name="buildingType" options={buildingTypes} />
      <SelectField label="Service Type"  name="serviceType"  options={serviceTypes}  />
      <SelectField label="Price"         name="price"        options={priceRanges}   />
      <SelectField label="Location"      name="location"     options={locations}     />
    </div>
  );
};

/* ── Property Modal ── */
const PropertyModal = ({ property, onClose }) => {
  if (!property) return null;
  return (
    <div className="listing-modal-overlay" onClick={onClose}>
      <div className="listing-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="listing-modal-close" onClick={onClose} aria-label="Close">
          <FaTimes />
        </button>
        <div className="listing-modal-grid">
          <div className="listing-modal-img-wrapper">
            <img src={property.image} alt={property.title}
              onError={(e) => { e.target.src = 'https://via.placeholder.com/800x500/1e293b/fff?text=Property'; }} />
          </div>
          <div className="listing-modal-info">
            <div className="listing-modal-badges">
              <span className="lm-badge">{property.buildingType}</span>
              <span className="lm-badge">{property.serviceType}</span>
            </div>
            <h2>{property.title}</h2>
            <p className="lm-price">{property.price}</p>
            <div className="lm-features">
              <span>🛏 {property.bedrooms} Bedrooms</span>
              <span>🛁 {property.bathrooms} Bathrooms</span>
              <span>📐 {property.area}</span>
              <span>📍 {property.location}</span>
            </div>
            <p className="lm-desc">{property.description}</p>
            <button className="lm-action-btn" onClick={() => alert('Connecting you with an agent…')}>
              Contact Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Property Card ── */
const PropertyCard = ({ property, onClick }) => (
  <div className="listing-card" onClick={() => onClick(property)}>
    <div className="listing-card-image-wrapper">
      <img src={property.image} alt={property.title} loading="lazy" className="listing-card-img"
        onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300/1e293b/fff?text=Property'; }} />
      <div className="listing-card-badges">
        <span className="lc-badge">{property.buildingType}</span>
        <span className="lc-badge">{property.serviceType}</span>
      </div>
    </div>
    <div className="listing-card-body">
      <div className="lc-title-price">
        <h3 className="lc-title">{property.title}</h3>
        <span className="lc-price">{property.price}</span>
      </div>
      <p className="lc-desc">{property.description}</p>
      <div className="lc-features">
        <span><FaBath className="lc-icon" /> {property.bathrooms} Bathroom{property.bathrooms > 1 ? 's' : ''}</span>
        <span><FaBed  className="lc-icon" /> {property.bedrooms} Bedroom{property.bedrooms > 1 ? 's' : ''}</span>
        <span><FaRulerCombined className="lc-icon" /> {property.area}</span>
      </div>
    </div>
  </div>
);

/* ── Main Listing Page ── */
const ListingPage = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [filters, setFilters] = useState({
    buildingType: 'All type',
    serviceType:  'All type',
    price:        '50,000 - $150,000',
    location:     'All location',
  });

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const btMatch = filters.buildingType === 'All type' || p.buildingType === filters.buildingType;
      const stMatch = filters.serviceType  === 'All type' || p.serviceType  === filters.serviceType;
      const locMatch = filters.location    === 'All location' || p.location === filters.location;
      return btMatch && stMatch && locMatch;
    });
  }, [filters]);

  return (
    <div style={{ overflowX: 'hidden' }}>
      <Header />
      <div style={{ paddingTop: '80px' }}>
        {/* Hero */}
        <div className="listing-hero">
          <h1>Explore Our Exclusive <br />Property Listings</h1>
          <p>
            Browse through a curated selection of properties tailored to your needs.<br />
            Find your dream home, investment, or rental today.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="listing-page-container">
          <FilterBar filters={filters} onChange={handleFilterChange} />

          {/* Property Grid */}
          <div className="listing-grid">
            {filtered.length === 0 ? (
              <div className="listing-empty">
                <p>No properties match your current filters. Try adjusting the criteria.</p>
              </div>
            ) : (
              filtered.map((property) => (
                <PropertyCard key={property.id} property={property} onClick={setSelected} />
              ))
            )}
          </div>
        </div>

        <CTABanner
          title="Find Your Perfect Property Now!"
          subtitle="Browse our latest listings and take the next step toward your dream home."
          buttonText="Start Your Search"
          onButtonClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          bgImage={`${process.env.PUBLIC_URL}/assets/images/image 3.1.png`}
          layout="centered"
        />

        <Footer />
      </div>

      <PropertyModal property={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default ListingPage;
