import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import TeaserVideo from '../components/TeaserVideo/TeaserVideo';
import WhatWeOffer from '../components/WhatWeOffer/WhatWeOffer';
import Facilities from '../components/Facilities/Facilities';
import PropertyListings from '../components/PropertyListings/PropertyListings';
import Testimonials from '../components/Testimonials/Testimonials';
import Partners from '../components/Partners/Partners';
import GettingStarted from '../components/GettingStarted/GettingStarted';
import FAQ from '../components/FAQ/FAQ';
import CTABanner from '../components/Common/CTABanner';
import Footer from '../components/Footer/Footer';
import DesignNotice from '../components/DesignNotice/DesignNotice';

const HomePage = () => {
  const navigate = useNavigate();

  const handleStartSearch = () => {
    navigate('/listings');
  };

  return (
    <div className="homepage-view" style={{ overflowX: 'hidden' }}>
      <Header />
      <Hero />
      <TeaserVideo />
      <WhatWeOffer />
      <Facilities />
      
      {/* Property Listings section with custom headers for home view */}
      <section className="home-property-listings-section" style={{ padding: '6rem 0', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ padding: '0 2rem', marginBottom: '3.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.8rem', fontWeight: 800, color: '#111827', marginBottom: '1rem' }}>
            Explore And Browse Our <br />Exclusive Property Listings
          </h2>
        </div>
        <div style={{ padding: '0 2rem' }}>
          <PropertyListings limit={3} />
        </div>
      </section>

      <Testimonials />
      <Partners />
      <GettingStarted />
      <FAQ />

      <CTABanner 
        title="Find Your Perfect Property With Urbanet"
        subtitle="Looking for your dream home? Urbanet makes property searching easy and stress-free! With our user-friendly platform and expert agents,"
        buttonText="Start Your Search"
        onButtonClick={handleStartSearch}
        bgImage="/assets/images/Photo 2.png" 
        layout="split"
      />

      <Footer />
      <DesignNotice />
    </div>
  );
};

export default HomePage;