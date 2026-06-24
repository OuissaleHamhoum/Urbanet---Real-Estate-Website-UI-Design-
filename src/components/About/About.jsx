import React from 'react';
import './About.css';

const About = () => {
  const values = [
    {
      icon: 'fa-shield-alt',
      title: 'Integrity',
      description: 'We uphold honesty and transparency in every transaction.'
    },
    {
      icon: 'fa-lightbulb',
      title: 'Innovation',
      description: 'Leveraging technology to redefine real estate experiences.'
    },
    {
      icon: 'fa-users',
      title: 'Customer-Centric',
      description: 'Your needs are at the heart of everything we do.'
    },
    {
      icon: 'fa-star',
      title: 'Excellence',
      description: 'Committed to providing the highest standards of service.'
    },
    {
      icon: 'fa-leaf',
      title: 'Sustainability',
      description: 'Promoting eco-friendly practices within the real estate industry.'
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-header">
          <span className="section-tag">ABOUT US</span>
          <h2 className="section-title">Explore Our World</h2>
          <p className="section-subtitle">
            Step into the world of Urbanet, where exceptional living spaces meet modern luxury and convenience.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-image">
            <img 
              src="/assets/images/Image 3.png" 
              alt="About Urbanet"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400/667eea/ffffff?text=Urbanet';
              }}
            />
          </div>
          <div className="about-content">
            <h3>The Experts Behind Our Success</h3>
            <p>
              Committed experts driven by a passion for turning your real estate dreams into reality.
              With years of experience and a deep understanding of the market, we guide you through 
              every step of your property journey.
            </p>
            <div className="values-grid">
              {values.map((item, index) => (
                <div key={index} className="value-card">
                  <div className="value-icon">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <div className="stat-number">500+</div>
            <div className="stat-label">Properties Sold</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">200+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">15+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4.9★</div>
            <div className="stat-label">Client Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;