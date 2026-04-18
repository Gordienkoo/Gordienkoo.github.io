// src/pages/HomePage.jsx
import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/home/HeroSection';
import CalendarSection from '../components/home/CalendarSection';
import SocialLinks from '../components/home/SocialLinks';
// import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <HeroSection />
      <CalendarSection />
      <SocialLinks />
    </div>
  );
};

export default HomePage;