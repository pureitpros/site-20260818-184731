import React from 'react';

const services = [
  {
    title: 'Ding & Dent Repair',
    description:
      'Whether it is a small dent or major collision damage, our dent and ding repair experts have you covered.',
    image: 'https://autocraft-inc.com/wp-content/smush-webp/2021/05/dent-repair.jpg.webp',
  },
  {
    title: 'Painting & Refinishing',
    description:
      'AutoCraft has been proudly using the highest quality Sikkens Paint for over 27 years.',
    image: 'https://autocraft-inc.com/wp-content/smush-webp/2021/05/car-painting.jpg.webp',
  },
  {
    title: 'Frame Repair',
    description:
      "We specialize in all frame types and with specialized tools calibrated to the industry's standards.",
    image: 'https://autocraft-inc.com/wp-content/smush-webp/2021/05/frame-repair.jpg.webp',
  },
  {
    title: 'Repair Programs',
    description:
      'Once your claim is filed we will serve you from start to finish, ensuring that all of your needs are met along the way.',
    image: 'https://autocraft-inc.com/wp-content/smush-webp/2021/05/repair-programs.jpg.webp',
  },
  {
    title: 'Lifetime Warranty',
    description:
      'We guarantee our body and paint work to the highest standards. Learn more about our warranty.',
    image: 'https://autocraft-inc.com/wp-content/smush-webp/2021/05/lifetime-warranty.jpg.webp',
  },
  {
    title: 'Towing Services',
    description:
      'We guarantee our body and paint work to the highest standards. Learn more about our warranty.',
    image: 'https://autocraft-inc.com/wp-content/smush-webp/2021/05/towing-service.jpg.webp',
  },
];

const Services = () => {
  return (
    <section id="services" className="w-full py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Eugene & Springfield's Full-Service Auto Body Repair Shops
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            We know that dealing with vehicle damage can be stressful, which is why we are
            dedicated to making the process as seamless as possible. Our facility offers
            comprehensive auto body repair solutions that cover everything from paint matching
            and dent removal to insurance coordination, ensuring your vehicle looks and drives
            like new.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;