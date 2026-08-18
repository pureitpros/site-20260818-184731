import React from 'react';
import { Star, ExternalLink } from 'lucide-react';

const testimonials = [
  {
    quote:
      "We would send EVERYONE we know who needs your services. Your workmanship is top shelf...thank you",
    name: 'Terril Dean',
    role: 'Toyota Owner',
  },
  {
    quote:
      "I stopped at Auto Craft on Main Street in Springfield. Even though he was really busy, Leroy helped me immediately! He answered all of my questions in a very professional manner. This place is extremely professional, efficient, and provides personal service! I will definitely be back if I should ever need their expertise!",
    name: 'Ivy Lizsow',
    role: 'Customer',
  },
  {
    quote:
      "I had a problem with my passenger door. Friends of mine recommended AutoCraft. I dealt with two different women that worked there. They were both knowledgeable, professional, and awesome. They diagnosed and fixed the problem and didn't charge me a dime. I certainly will return and wish I could give AutoCraft 6 stars for the best customer service I've seen in a long time.",
    name: 'Joey Jensen',
    role: 'Customer',
  },
  {
    quote:
      "The body work done on my car was exceptional. The parts manager worked with me to get me the best deal I could get. The guys who did the work were great, the car looks like new again. They even detailed the car inside and out. If I ever need body work on my car again, I will definitely go to Auto Craft in Springfield, Oregon.",
    name: 'Kimberly T.',
    role: 'Customer',
  },
  {
    quote:
      "All I can say is WOW. I hope we don't need to use their collision services again any time soon, but if you're looking for a company who knows good ol' fashioned excellent customer service, please give them a chance to impress you!",
    name: 'Bonnie L.',
    role: 'Customer',
  },
  {
    quote:
      "First time going to them and they were so nice. Been to other places that they are so rude and no conversation. Jamie, who took care of us was awesome. Just got this good vibe from her. I will recommend others to go check them out.",
    name: 'Annette Morales',
    role: 'Customer',
  },
];

const Testimonials = () => {
  return (
    <section id="reviews" className="w-full py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Are Saying
          </h2>
          <p className="text-gray-600 mb-6">Read more reviews from Carwise</a></p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://www.carwise.com/auto-body-shops/auto-craft-inc-eugene-or-97402/461305"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors duration-200"
            >
              Eugene Location Reviews
              <ExternalLink size={16} />
            </a>
            <a
              href="https://www.carwise.com/auto-body-shops/auto-craft-inc-springfield-or-97477/462612"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors duration-200"
            >
              Springfield Location Reviews
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed flex-1 mb-4">"{t.quote}"</p>
              <div>
                <p className="font-bold text-gray-900">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;