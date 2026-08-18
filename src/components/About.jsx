import React from 'react';

const About = () => {
  return (
    <section id="about" className="w-full py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 sm:mb-20">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://autocraft-inc.com/wp-content/smush-webp/2026/08/AC_Estimator-final.jpg.webp"
              alt="AutoCraft estimator"
              className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-lg mt-8"
            />
            <img
              src="https://autocraft-inc.com/wp-content/smush-webp/2026/08/AC_Painter-final.jpg.webp"
              alt="AutoCraft painter"
              className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-lg"
            />
          </div>
          <div>
            <span className="text-red-600 font-semibold uppercase tracking-wide text-sm">
              Why AutoCraft
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-6">
              We are a family business
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Serving Eugene, Oregon for 37+ years, our family-run collision repair shop
              provides expert auto body repair with unmatched care and integrity. Whether it's
              minor dents or major collision damage, we're committed to restoring your vehicle
              to perfection while delivering the personalized service you deserve.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            <div className="text-center lg:text-left">
              <p className="text-5xl sm:text-6xl font-bold text-red-600 mb-2">37+</p>
              <p className="text-xl font-bold text-gray-900">Years of Industrial Experience</p>
            </div>
            <div className="lg:col-span-2">
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Accidents can be stressful, but getting your vehicle back to its best shouldn't
                be. Since 1988, AutoCraft Collision Repair has delivered dependable,
                high-quality collision repair. We take pride in every detail, ensuring your
                vehicle is restored with precision and care. When you choose us, you're
                choosing trusted service built on decades of experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;