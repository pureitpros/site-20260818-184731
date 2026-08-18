import React from 'react';
import { Zap, ArrowRight } from 'lucide-react';

const EVRepair = () => {
  return (
    <section id="ev-repairs" className="w-full py-16 sm:py-20 lg:py-24 bg-gray-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                <Zap size={24} className="text-white" />
              </div>
              <span className="text-red-500 font-semibold uppercase tracking-wide text-sm">
                Electric Vehicle Experts
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
              Eugene & Springfield's Tesla & Rivian EV Body Repair Experts
            </h2>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
              We know that dealing with vehicle damage can be stressful, which is why we are
              dedicated to making the process as seamless as possible. Our facility offers
              comprehensive auto body repair solutions that cover everything from paint matching
              and dent removal to insurance coordination, ensuring your vehicle looks and drives
              like new.
            </p>
            <a
              href="https://autocraft-inc.com/ev-repairs"
              className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 text-white font-bold rounded-lg shadow-lg hover:bg-red-700 hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Learn More About EV Repairs
              <ArrowRight size={20} />
            </a>
          </div>
          <div className="relative">
            <img
              src="https://autocraft-inc.com/wp-content/smush-webp/2021/05/frame-repair.jpg.webp"
              alt="EV body repair"
              className="w-full h-72 sm:h-96 object-cover rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EVRepair;