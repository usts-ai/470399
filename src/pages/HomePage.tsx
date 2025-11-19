import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CharmesGrid from '../components/CharmesGrid';
import Stats from '../components/Stats';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF3E0] via-white to-[#FAF3E0]">
      <Header />
      <Hero />
      <Features />
      <Stats />
      <CharmesGrid />
      <Footer />
    </div>
  );
};

export default HomePage;
