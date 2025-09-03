
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative bg-cover bg-center text-white" 
      style={{ backgroundImage: "url('https://picsum.photos/seed/tech/1920/1080')" }}
    >
      <div className="absolute inset-0 bg-gray-900 bg-opacity-60"></div>
      <div className="relative container mx-auto px-6 py-32 md:py-48 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
          Driving Your Business Forward with
          <span className="block text-blue-400 mt-2">Innovative IT Solutions</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-8">
          EL LTD provides cutting-edge technology services to streamline your operations, enhance security, and fuel your growth.
        </p>
        <a 
          href="#contact" 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 inline-block"
        >
          Get a Free Consultation
        </a>
      </div>
    </section>
  );
};

export default Hero;
