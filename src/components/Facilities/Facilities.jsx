import React from 'react';
import { 
  FaCheckCircle, 
  FaSearch, 
  FaHeadset, 
  FaMagic, 
  FaRegImage, 
  FaDollarSign, 
  FaRegCreditCard, 
  FaUsers 
} from 'react-icons/fa';
import './Facilities.css';

const Facilities = () => {
  const facilities = [
    {
      icon: <FaCheckCircle />,
      title: "Verified Property Listings",
      description: "100% trusted properties for peace of mind."
    },
    {
      icon: <FaSearch />,
      title: "Advanced Search Filters",
      description: "Find properties tailored to your preferences."
    },
    {
      icon: <FaHeadset />,
      title: "Expert Support",
      description: "Agents and consultants at your service."
    },
    {
      icon: <FaMagic />,
      title: "User-Friendly Platform",
      description: "Simple navigation for seamless browsing."
    },
    {
      icon: <FaRegImage />,
      title: "Virtual Tours",
      description: "Explore properties from the comfort of your home."
    },
    {
      icon: <FaDollarSign />,
      title: "Affordable Pricing",
      description: "Competitive rates for every budget."
    },
    {
      icon: <FaRegCreditCard />,
      title: "Flexible Payment Options",
      description: "Tailored payment plans for ease."
    },
    {
      icon: <FaUsers />,
      title: "Community Insights",
      description: "Discover neighborhoods that fit your lifestyle."
    }
  ];

  return (
    <section className="facilities-section">
      <div className="facilities-container">
        <div className="facilities-header">
          <h2 className="facilities-title">Discover The Facilities <br />We Offer At Urbanet</h2>
          <p className="facilities-subtitle">
            With innovative solutions, market expertise, and a customer-first approach, we simplify the process to ensure a smooth experience.
          </p>
        </div>

        <div className="facilities-grid">
          {facilities.map((fac, index) => (
            <div key={index} className="facility-card">
              <div className="facility-icon">
                {fac.icon}
              </div>
              <h3 className="facility-card-title">{fac.title}</h3>
              <p className="facility-card-desc">{fac.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
