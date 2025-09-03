
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">What Our Clients Say</h2>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">
            We are proud to have earned the trust of businesses across various industries.
          </p>
          <div className="mt-4 w-24 h-1 bg-blue-600 mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg shadow-lg flex flex-col">
              <div className="flex-grow">
                <svg className="w-10 h-10 text-blue-200 mb-4" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M9.33 6.984h5.336l-2.672 8h-5.336l2.672-8zM22.672 6.984h5.336l-2.672 8h-5.336l2.672-8zM0 25.016q0 1.648 1.176 2.824t2.824 1.176h24q1.648 0 2.824-1.176t1.176-2.824v-18.032q0-1.648-1.176-2.824t-2.824-1.176h-24q-1.648 0-2.824 1.176t-1.176 2.824v18.032z" />
                </svg>
                <p className="text-gray-600 italic">"{testimonial.quote}"</p>
              </div>
              <div className="flex items-center mt-6 pt-6 border-t border-gray-200">
                <img src={testimonial.avatarUrl} alt={testimonial.author} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-bold text-gray-800">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
