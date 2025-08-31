import React from 'react';
import { FiMapPin, FiCheckCircle } from 'react-icons/fi';

export default function ServiceArea() {
  return (
    <section id='OurCoverage' className="py-20 md:py-28 relative bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <div className="absolute inset-0 bg-[url('/dark-texture.png')] opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-sm font-semibold text-[#e60459] bg-[#e60459]/20 rounded-full mb-4">
            Nationwide Service
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Protecting <span className="text-[#e60459]">Homes Nationwide</span> From Wildfire Devastation
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            You never know when tragedy races through your neighborhood. Better to be safe than sorry...
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Image Container */}
          <div className="w-full lg:w-1/2 h-96 rounded-2xl overflow-hidden shadow-lg border border-white/10 backdrop-blur-md">
            <img 
              src="https://images.unsplash.com/photo-1593113630400-ea4288922497?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80" 
              alt="Home protected by fire mitigation system" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Coverage Info */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white/5 p-8 rounded-2xl shadow-lg border border-white/10 backdrop-blur-md">
              <div className="flex items-center mb-6">
                <FiMapPin className="w-6 h-6 text-[#e60459] mr-2" />
                <h3 className="text-2xl font-bold text-white">
                  Our Protection Coverage
                </h3>
              </div>

              <p className="text-gray-300 mb-4">
                Ask the more than 43,000 California property owners who've amassed more than <span className="font-bold text-white">$200 BILLION</span> of lost property in the last few years due to wildfires.
              </p>
              
              <p className="text-gray-300 mb-4">
                No one is going to do more to save your property and memories than you. And with the security of <span className="text-[#e60459] font-semibold">FLAMEQUENCHER Rooftop Fire Mitigation Sprinklers</span>.
              </p>
              
              <p className="text-gray-300 mb-4">
                Imagine as smoke fills the neighborhood and flames are fast approaching - you simply turn a valve and your property is saturated with lifesaving water, protecting your home's roof and surroundings in a bubble of moisture-dense protection.
              </p>
              
              <p className="text-gray-300 mb-6">
                A simple, straightforward and relatively inexpensive way to shield your home from flying embers and spark-filled winds. You work hard for your home and lifestyle. You paid big money in owning, maintaining and insuring your property.
              </p>
              
              <div className="flex items-center mb-6">
                <FiCheckCircle className="w-5 h-5 text-[#e60459] mr-2" />
                <p className="text-white font-semibold">Our systems are as simple or as complicated as they need to be</p>
              </div>
              
              <ul className="text-gray-300 mb-8 pl-6 list-disc space-y-2">
                <li>Modest rooftop sprinkler systems for your home</li>
                <li>Elaborate systems with dedicated tanks and pumps</li>
                <li>Protection for homes, barns, workshops and more</li>
              </ul>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-white/10">
                <a 
                  href="#form" 
                  className="px-6 py-3 bg-[#e60459] text-white birthstone font-semibold rounded-md text-center transition-all hover:bg-[#c4044d] hover:scale-105"
                >
                  Get Started
                </a>
                <a 
                  href="https://lead-dashboard-opal.vercel.app/auth/sign-up" 
                  target='_blank'
                  className="px-6 py-3 bg-transparent border birthstone border-[#e60459] text-[#e60459] font-semibold rounded-md text-center transition-all hover:bg-[#e60459] hover:text-white"
                >
                  Become an Authorized Vendor
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}