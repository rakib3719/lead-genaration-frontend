import React from 'react';
import { FiMapPin, FiCheckCircle } from 'react-icons/fi';

export default function ServiceArea() {
  const cities = [
    "Los Angeles", "San Diego", "San Jose", 
    "San Francisco", "Fresno", "Sacramento",
    "Long Beach", "Oakland", "Bakersfield",
    "Anaheim", "Santa Ana", "Riverside"
  ];

  const popularAreas = [
    "Silicon Valley", "Orange County", 
    "East Bay", "Inland Empire", 
    "San Fernando Valley", "South Bay"
  ];

  return (
    <section id='OurCoverage' className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-sm font-semibold text-[#e60459] bg-[#ffe6ee] rounded-full mb-4">
            Our Coverage
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Serving <span className="text-[#e60459]">California</span> Communities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide premium plumbing services across the Golden State
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Map Container */}
          <div className="w-full lg:w-1/2 h-96 rounded-xl overflow-hidden shadow-xl border border-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6509164.58345779!2d-119.6144247217504!3d37.27187450544901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb9fe5f285e3d%3A0x8b5109a227086f55!2sCalifornia!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="rounded-xl"
              title="California Service Area"
            ></iframe>
          </div>

          {/* Cities List */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center mb-6">
                <FiMapPin className="w-6 h-6 text-[#e60459] mr-2" />
                <h3 className="text-2xl font-bold text-gray-900">
                  We Serve These Areas
                </h3>
              </div>

              {/* Major Cities */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">
                  Major Cities:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cities.map((city, index) => (
                    <div key={index} className="flex items-center">
                      <FiCheckCircle className="w-4 h-4 text-[#00b074] mr-2" />
                      <span className="text-gray-700">{city}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regions */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-4">
                  Popular Regions:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {popularAreas.map((area, index) => (
                    <div key={index} className="flex items-center">
                      <FiCheckCircle className="w-4 h-4 text-[#00a0d2] mr-2" />
                      <span className="text-gray-700">{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-gray-600 mb-4">
                  Don't see your location? Contact us to check availability!
                </p>
                {/* <button className="px-6 py-3 bg-gradient-to-r from-[#e60459] to-[#ff3366] text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300">
                  Verify Coverage
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}