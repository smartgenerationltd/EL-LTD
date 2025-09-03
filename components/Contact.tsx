import React from 'react';
import { Service } from '../types';

interface ContactProps {
  services: Service[];
  selectedService: string;
  setSelectedService: (service: string) => void;
}

const Contact: React.FC<ContactProps> = ({ services, selectedService, setSelectedService }) => {
  return (
    <section id="contact" className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
          <p className="text-lg text-gray-300 mt-2 max-w-2xl mx-auto">
            Have a project in mind or just want to learn more? We'd love to hear from you.
          </p>
          <div className="mt-4 w-24 h-1 bg-blue-500 mx-auto rounded"></div>
        </div>
        <div className="max-w-4xl mx-auto bg-gray-700 p-8 md:p-12 rounded-lg shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Contact Form Simulation */}
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="first-name" className="block text-sm font-medium text-gray-300">First name</label>
                  <input type="text" id="first-name" placeholder="John" className="mt-1 block w-full bg-gray-600 border-gray-500 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-sm font-medium text-gray-300">Last name</label>
                  <input type="text" id="last-name" placeholder="Doe" className="mt-1 block w-full bg-gray-600 border-gray-500 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                </div>
              </div>
              <div className="mt-6">
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
                <input type="email" id="email" placeholder="you@example.com" className="mt-1 block w-full bg-gray-600 border-gray-500 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div className="mt-6">
                <label htmlFor="service" className="block text-sm font-medium text-gray-300">Service of Interest</label>
                <select
                  id="service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="mt-1 block w-full bg-gray-600 border-gray-500 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  aria-label="Service of Interest"
                >
                  <option value="" disabled>-- Select a service --</option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
                <textarea id="message" rows={4} placeholder="How can we help you?" className="mt-1 block w-full bg-gray-600 border-gray-500 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <div className="mt-6">
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition duration-300">
                  Send Message
                </button>
              </div>
            </form>
            
            {/* Contact Info */}
            <div className="space-y-6 flex flex-col justify-center">
              <h3 className="text-xl font-semibold text-white">Contact Information</h3>
              <div>
                <p className="text-lg font-bold text-gray-100">Elisee Mulindahabi</p>
                <p className="text-blue-400">ITC/Information Manager</p>
              </div>
              <div className="pt-4 space-y-4">
                <div className="flex items-center space-x-4">
                  <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <a href="tel:+250788492522" className="text-gray-200 hover:text-white transition-colors break-all">+250 788 492 522</a>
                </div>
                <div className="flex items-center space-x-4">
                  <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <a href="mailto:elisee.mulindahabi@gmail.com" className="text-gray-200 hover:text-white transition-colors break-all">elisee.mulindahabi@gmail.com</a>
                </div>
                <div className="flex items-center space-x-4">
                  <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <a href="https://linkedin.com/in/elisee-mulindahabi-153a2789" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition-colors">
                    linkedin.com/in/elisee-mulindahabi
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;