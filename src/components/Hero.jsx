import React from 'react';
import { Phone, Truck, ShieldCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="w-full bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://autocraft-inc.com/wp-content/smush-webp/2021/05/frame-repair.jpg.webp"
          alt="AutoCraft collision repair background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 bg-red-600 text-white text-sm font-semibold rounded-full mb-6">
            Serving Eugene & Springfield for 37+ Years
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Welcome to AutoCraft Collision Repair Centers
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-8 leading-relaxed">
            Cars were a lot different 38 years ago, but one thing stays the same: the need for
            quality craftsmanship. Serving the Eugene and Springfield area for over three
            decades, AutoCraft, Inc. provides top-quality auto body repair, precise auto
            painting, and expert bodywork for all vehicles on the road today, from modern EVs
            and luxury cars to every other brand, make, and model.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:5416362326"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white font-bold rounded-lg shadow-lg hover:bg-red-700 hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <Phone size={20} />
              Text for an Estimate: 541-636-2326
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 font-bold rounded-lg shadow-lg hover:bg-gray-100 hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Our Services
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 mt-10 pt-8 border-t border-gray-700">
            <div className="flex items-center gap-3 text-gray-200">
              <Truck size={24} className="text-red-500" />
              <span>Free Local Pick-Up & Delivery</span>
            </div>
            <div className="flex items-center gap-3 text-gray-200">
              <ShieldCheck size={24} className="text-red-500" />
              <span>Lifetime Warranty on Repairs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;