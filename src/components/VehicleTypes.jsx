import React from 'react';

const brands = ['Mercedes', 'BMW', 'Audi', 'Land Rover', 'Porsche', 'Tesla', 'Rivian'];

const VehicleTypes = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://autocraft-inc.com/wp-content/smush-webp/2025/05/luxury.jpg.webp"
              alt="Luxury vehicle detail"
              className="w-full h-72 sm:h-96 object-cover rounded-lg shadow-xl"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              An Auto Body Shop for Every Vehicle
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
              Whether it's your daily driver or a cherished classic, AutoCraft Inc. provides
              expert collision repair, painting (including precise manufacturer color
              matching), and restoration for all makes and models, including luxury, classics
              and specialty cars, as well as European luxury brands.
            </p>
            <div className="flex flex-wrap gap-3">
              {brands.map((brand) => (
                <span
                  key={brand}
                  className="px-4 py-2 bg-gray-100 text-gray-800 font-semibold rounded-full border border-gray-200 hover:bg-red-600 hover:text-white transition-colors duration-200"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehicleTypes;