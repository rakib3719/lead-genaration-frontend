import React from 'react';
import { FiEdit, FiUser, FiTool } from 'react-icons/fi';

export default function HowItWorks() {
  const steps = [
    {
      icon: <FiEdit className="w-6 h-6" />,
      title: "Fill Our Quick Form",
      description: "30-second request submission - no lengthy paperwork required",
      accent: "bg-[#ffe6ee] text-[#e60459]"
    },
    {
      icon: <FiUser className="w-6 h-6" />,
      title: "Get Matched Instantly",
      description: "We connect you with top-rated local plumbers in your area",
      accent: "bg-[#e6f7ff] text-[#00a0d2]"
    },
    {
      icon: <FiTool className="w-6 h-6" />,
      title: "Receive Fast Service",
      description: "Same-day or within hours professional plumbing service",
      accent: "bg-[#e6ffee] text-[#00b074]"
    }
  ];

  return (
    <section id='op' className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-sm font-semibold text-[#e60459] bg-[#ffe6ee] rounded-full mb-4">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Simple <span className="text-[#e60459]">3-Step</span> Solution
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Getting quality plumbing service has never been easier with our streamlined process
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex-1 group">
              {/* Step Card */}
              <div className="h-full bg-white p-8 rounded-xl shadow-md transition-all duration-300 border border-gray-100 flex flex-col items-center text-center">
                {/* Step Number */}
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white border-4 border-gray-100 text-gray-800 font-bold text-xl mb-6 relative -mt-14 shadow-sm">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className={`w-16 h-16 flex items-center justify-center rounded-full ${step.accent} mb-6 transition-all duration-300 group-hover:scale-110`}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  {step.description}
                </p>
              </div>
              
              {/* Arrow (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex items-center justify-center my-4">
                  <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-gradient-to-r birthstone from-[#e60459] to-[#ff3366] text-white font-semibold rounded-full transition-all duration-300 transform cursor-pointer">
            Start Your Service Now
          </button>
        </div>
      </div>
    </section>
  );
}

