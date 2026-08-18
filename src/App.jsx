import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import EVRepair from './components/EVRepair';
import About from './components/About';
import VehicleTypes from './components/VehicleTypes';
import Promise from './components/Promise';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <EVRepair />
      <About />
      <VehicleTypes />
      <Promise />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;