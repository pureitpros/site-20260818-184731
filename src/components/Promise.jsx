import React from 'react';
import { Phone } from 'lucide-react';

const Promise = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-red-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
          Our Promise
        </h2>
        <p className="text-red-50 text-base sm:text-lg leading-relaxed mb-8">
          If you've been in an accident, turn to the AutoCraft team for the best in auto body
          collision repair. We're committed to providing outstanding service and the highest
          quality repair work to get you back on the road as soon as possible. Your vehicle is
          a major investment, and we understand the value of a job well done.
        </p>
        <a
          href="tel:541-342-5501"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-red-600 font-bold rounded-lg shadow-lg hover:bg-gray-100 hover:shadow-xl transform hover:scale-105 transition-all duration-200"
        >
          <Phone size={20} />
          AutoCraft Warranty
        </a>
      </div>
    </section>
  );
};

export default Promise;