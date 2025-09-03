import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { SERVICES } from './constants';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-sans">
      <Header />
      <main>
        <Hero />
        <Services onSelectService={handleSelectService} />
        <About />
        <Testimonials />
        <Contact 
          services={SERVICES}
          selectedService={selectedService}
          setSelectedService={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
};

export default App;