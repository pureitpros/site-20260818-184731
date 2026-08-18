import React from 'react';
import { Phone, MapPin, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center text-white font-bold text-xl">
                A
              </div>
              <span className="text-xl font-bold text-white">
                Auto<span className="text-red-500">Craft</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Trusted auto body shop serving Eugene and Springfield, OR for 37+ years. We
              specialize in collision repair, paint matching, frame repair, and EV repairs.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/autocraftoregon/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm hover:text-red-400 transition-colors duration-200"
              >
                <Share2 size={16} />
                Facebook
              </a>
              <a
                href="https://www.instagram.com/autocraft_collision_repair/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm hover:text-red-400 transition-colors duration-200"
              >
                <Share2 size={16} />
                Instagram
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-red-400 transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-red-400 transition-colors duration-200">
                  Services
                </a>
              </li>
              <li>
                <a href="#ev-repairs" className="hover:text-red-400 transition-colors duration-200">
                  EV Repairs
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-red-400 transition-colors duration-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-red-400 transition-colors duration-200">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Eugene Location</h3>
            <div className="space-y-2 text-sm">
              <a
                href="tel:541-342-5501"
                className="flex items-center gap-2 hover:text-red-400 transition-colors duration-200"
              >
                <Phone size={16} />
                541-342-5501
              </a>
              <p className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                Eugene, OR
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Springfield Location</h3>
            <div className="space-y-2 text-sm">
              <a
                href="tel:541-747-1616"
                className="flex items-center gap-2 hover:text-red-400 transition-colors duration-200"
              >
                <Phone size={16} />
                541-747-1616
              </a>
              <p className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                Springfield, OR
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-500">
          <p>
            Copyright {new Date().getFullYear()} AutoCraft Collision Repair. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;