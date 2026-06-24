import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import CTABanner from '../components/Common/CTABanner';
import Footer from '../components/Footer/Footer';
import './AboutPage.css';

/* ── Inline sub-components ── */

const AboutHero = () => (
  <section className="about-hero-section">
    <div className="about-hero-top">
      <div className="about-hero-left">
        <h1>
          Turning Real Estate <br />
          <em>Dreams</em> Into Reality.
        </h1>
      </div>
      <div className="about-hero-right">
        <p>
          Revolutionizing the way you buy, sell, and rent properties with trust,
          technology, and transparency — making real estate transactions seamless,
          efficient, and stress-free.
        </p>
      </div>
    </div>
    <div className="about-hero-image-wrapper">
      <img
        src={`${process.env.PUBLIC_URL}/assets/images/Home view.png`}
        alt="Urbanet Real Estate"
        className="about-hero-img"
      />
    </div>
  </section>
);

const AboutStats = () => {
  const stats = [
    { value: "10K+", label: "Properties Listed" },
    { value: "5K+",  label: "Happy Clients Served" },
    { value: "100+", label: "Professional Agents" },
    { value: "95%",  label: "Satisfaction Rate" },
  ];
  return (
    <section className="about-stats-section">
      <div className="about-stats-header">
        <div className="stats-heading-col">
          <h2>Shaping The Future Of <br />Real Estate With Inovation</h2>
        </div>
        <div className="stats-desc-col">
          <p>
            We are redefining real estate with innovation and excellence. By
            leveraging technology and market expertise, we make buying, selling,
            and renting seamless.
          </p>
        </div>
      </div>
      <div className="about-stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-block">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

const VisionMission = () => {
  const [activeTab, setActiveTab] = useState('vision');
  const content = {
    vision: {
      title: "Trusted & Innovative Real Estate Connection",
      body: "Finding the perfect home or investment property requires expertise, trust, and innovation. We bridge the gap between your real estate goals and seamless transactions by combining industry knowledge with cutting-edge technology.",
    },
    mission: {
      title: "Our Mission: Seamless Property Journeys",
      body: "Our mission is to empower buyers, sellers, and renters with the information and tools they need to make confident real estate decisions — at every price point, in every market.",
    },
  };
  return (
    <section className="vision-mission-section">
      <div className="vm-left-image">
        <img
          src={`${process.env.PUBLIC_URL}/assets/images/image%202.1.jpeg`}
          alt="Urbanet Interior"
        />
      </div>
      <div className="vm-right-card">
        <div className="vm-tabs">
          <button
            className={`vm-tab-btn ${activeTab === 'vision' ? 'active' : ''}`}
            onClick={() => setActiveTab('vision')}
          >
            Our Vision
          </button>
          <button
            className={`vm-tab-btn ${activeTab === 'mission' ? 'active' : ''}`}
            onClick={() => setActiveTab('mission')}
          >
            Our Mission
          </button>
        </div>
        <h3 className="vm-content-title">{content[activeTab].title}</h3>
        <p className="vm-content-body">{content[activeTab].body}</p>
        <div className="vm-indicator">
          <span className={`vm-indicator-dot ${activeTab === 'vision' ? 'active' : ''}`} />
          <span className={`vm-indicator-dot ${activeTab === 'mission' ? 'active' : ''}`} />
        </div>
      </div>
    </section>
  );
};

const CoreValues = () => {
  const values = [
    { title: "Integrity",         desc: "We uphold honesty and transparency in every transaction." },
    { title: "Innovation",        desc: "Leveraging technology to redefine real estate experiences." },
    { title: "Customer-Centric",  desc: "Your needs are at the heart of everything we do." },
    { title: "Excellence",        desc: "Committed to providing the highest standards of service." },
    { title: "Sustainability",    desc: "Promoting eco-friendly practices within the real estate industry." },
  ];
  return (
    <section className="core-values-section">
      <div className="cv-header">
        <h2>Our Core Values</h2>
        <p>
          We are redefining real estate with innovation and excellence. By
          leveraging technology and market expertise.
        </p>
      </div>
      <div className="cv-grid">
        <div className="cv-left-image">
          <img
            src={`${process.env.PUBLIC_URL}/assets/images/image 2.2.png`}
            alt="Luxury Interior"
          />
        </div>
        <div className="cv-right-list">
          {values.map((v, i) => (
            <div key={i} className="cv-value-item">
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExploreWorld = () => (
  <section className="explore-world-section">
    <div className="explore-header">
      <h2>Explore Our World</h2>
      <p>
        Step into the world of Urbanet, where exceptional living spaces meet
        modern luxury and convenience.
      </p>
    </div>
    <div className="explore-gallery">
      <div className="explore-left-stack">
        <img
          src={`${process.env.PUBLIC_URL}/assets/images/image 2.3.png`}
          alt="Property Interior 1"
        />
        <img
          src={`${process.env.PUBLIC_URL}/assets/images/image 2.4.png`}
          alt="Property Interior 2"
        />
      </div>
      <div className="explore-right-tall">
        <img
          src={`${process.env.PUBLIC_URL}/assets/images/image%202.5.png`}
          alt="Property Exterior"
        />
      </div>
    </div>
  </section>
);

const TeamGrid = () => {
  const team = [
    { name: "Amber Cullen",    role: "CEO & Founder",       img: "Personne%201.png" },
    { name: "Bernard Willow", role: "Head of Marketing",   img: "Personne%202.png" },
    { name: "Christine Nester",role: "Operations Manager",  img: "Personne%203.png" },
    { name: "David McKinsky", role: "Lead Agent",           img: "Personne%204.png" },
  ];
  return (
    <section className="team-section">
      <div className="team-header">
        <h2>The Experts Behind <br />Our Success</h2>
        <p>
          Committed experts driven by a passion for turning your real estate
          dreams into reality.
        </p>
      </div>
      <div className="team-grid">
        {team.map((member, i) => (
          <div key={i} className="team-card">
            <div className="team-card-img-wrapper">
              <img
                src={`${process.env.PUBLIC_URL}/assets/images/${member.img}`}
                alt={member.name}
                className="team-img"
              />
            </div>
            <div className="team-card-info">
              <h4 className="team-name">{member.name}</h4>
              <span className="team-role">{member.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── Main About Page ── */
const AboutPage = () => {
  const navigate = useNavigate();
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Header />
      <div style={{ paddingTop: '80px' }}>
        <div className="about-page-wrapper">
          <AboutHero />
          <AboutStats />
          <VisionMission />
          <CoreValues />
          <ExploreWorld />
          <TeamGrid />
        </div>

        <CTABanner
          title="Join The Urbanet Community Today!"
          subtitle="Discover how we can help you find, sell, or rent properties with ease."
          buttonText="Learn More"
          onButtonClick={() => navigate('/listings')}
          bgImage={`${process.env.PUBLIC_URL}/assets/images/2.jpeg`}
          layout="centered"
        />
        <Footer />
      </div>
    </div>
  );
};

export default AboutPage;
