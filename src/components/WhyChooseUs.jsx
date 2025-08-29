import React from 'react';
import { FiClock, FiAward, FiCheckCircle, FiDollarSign } from 'react-icons/fi';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FiClock className="w-8 h-8" />,
      title: "24/7 Emergency Plumbing",
      description: "Round-the-clock service for urgent issues - we're there when you need us most, day or night."
    },
    {
      icon: <FiAward className="w-8 h-8" />,
      title: "Licensed & Insured Professionals",
      description: "Our team consists of certified experts with proper credentials and full insurance coverage."
    },
    {
      icon: <FiCheckCircle className="w-8 h-8" />,
      title: "100% Satisfaction Guaranteed",
      description: "We stand behind our work with an unconditional guarantee of your complete satisfaction."
    },
    {
      icon: <FiDollarSign className="w-8 h-8" />,
      title: "Upfront Pricing – No Hidden Fees",
      description: "Transparent quotes before we start any work - no surprises, just honest service."
    }
  ];

  return (
    <section id='wcu' className="py-20 hidden lg:block md:py-28 relative bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <div className="absolute inset-0 bg-[url('/dark-texture.png')] opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-sm font-semibold text-[#e60459] bg-[#e60459]/20 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Excellence in Every Service Call
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We don&apos;t just meet expectations – we redefine what quality service means in the plumbing industry.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg hover:shadow-pink-500/20 transition-all duration-300"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#e60459]/20 text-[#e60459] mb-6 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-center text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-gray-200">
          <div className="flex items-center">
            <div className="text-3xl font-bold text-white mr-3">15+</div>
            <div>Years Experience</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-700"></div>
          <div className="flex items-center">
            <div className="text-3xl font-bold text-white mr-3">5,000+</div>
            <div>Happy Customers</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-700"></div>
          <div className="flex items-center">
            <div className="text-3xl font-bold text-white mr-3">24/7</div>
            <div>Availability</div>
          </div>
        </div>
      </div>
    </section>
  );
}
