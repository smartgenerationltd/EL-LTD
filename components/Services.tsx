import React from 'react';
import { SERVICES } from '../constants';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Our Services</h2>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">
            We offer a comprehensive suite of IT services to meet the needs of modern businesses.
          </p>
          <div className="mt-4 w-24 h-1 bg-blue-600 mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
              <div className="flex-grow">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
              <div className="mt-8">
                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full text-center bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors duration-300 transform hover:scale-105"
                  aria-label={`Request a quote for ${service.title}`}
                >
                  Request a Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;