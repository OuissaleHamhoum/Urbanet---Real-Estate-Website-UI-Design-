import React from 'react';
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import PropertyListings from '../components/PropertyListings/PropertyListings';
import Footer from '../components/Footer/Footer';
import DesignNotice from '../components/DesignNotice/DesignNotice';

const HomePage = () => {
  return (
    <div className="homepage">
      <Header />
      <Hero />
      <PropertyListings />
      <Footer />
      <DesignNotice />
    </div>
  );
};

export default HomePage;