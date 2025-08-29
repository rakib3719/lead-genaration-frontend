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
    <section id='wcu' className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-sm font-semibold text-[#e60459] bg-[#ffe6ee] rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Excellence in Every Service Call
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We don't just meet expectations - we redefine what quality service means in the plumbing industry.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg  transition-all duration-300 transform  border border-gray-100"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#fff0f5] text-[#e60459] mb-6 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-center text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="flex items-center">
            <div className="text-3xl font-bold text-gray-900 mr-3">15+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-200"></div>
          <div className="flex items-center">
            <div className="text-3xl font-bold text-gray-900 mr-3">5,000+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-200"></div>
          <div className="flex items-center">
            <div className="text-3xl font-bold text-gray-900 mr-3">24/7</div>
            <div className="text-gray-600">Availability</div>
          </div>
        </div>
      </div>
    </section>
  );
}