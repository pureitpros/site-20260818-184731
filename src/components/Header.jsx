import React, { useState } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'EV Repairs', href: '#ev-repairs' },
    { label: 'About Us', href: '#about' },
    { label: 'Reviews', href: '#reviews' },
  ];

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-md">
      <div className="w-full bg-gray-900 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between py-2 gap-1 sm:gap-0">
          <div className="flex items-center gap-2">
            <MessageSquare size={14} className="text-red-500" />
            <a href="tel:5416362326" className="hover:text-red-400 transition-colors duration-200">
              Text 541-636-2326 for an Estimate Today
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:541-342-5501" className="hover:text-red-400 transition-colors duration-200">
              Eugene | 541-342-5501
            </a>
            <a href="tel:541-747-1616" className="hover:text-red-400 transition-colors duration-200">
              Springfield | 541-747-1616
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center text-white font-bold text-xl">
              A
            </div>
            <span className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Auto<span className="text-red-600">Craft</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-700 font-medium hover:text-red-600 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:541-342-5501"
              className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gray-900 p-2"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="flex flex-col px-4 sm:px-6 py-4 gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 font-medium hover:text-red-600 transition-colors duration-200 py-2 border-b border-gray-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:541-342-5501"
              className="mt-2 flex items-center justify-center gap-2 px-5 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition-all duration-200"
            >
              <Phone size={16} />
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;