'use client'
import React, { useState } from 'react';
import { FiUser, FiPhone, FiMail, FiMapPin, FiCalendar, FiMessageSquare, FiHome, FiCheck } from 'react-icons/fi';
import formImage from '@/assets/form.png'
import Image from 'next/image';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import Swal from 'sweetalert2';

export default function LeadForm() {

const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    propertyAddress: '',
    city: '',
    state: '',
    county : '',
    zip: '',
    wellWater: '',
    tankSize: '',
    homeSize: '',
    stories: '',
    bestTimeToCall: '',
    serviceDate: '',
    serviceNeeded: '',
    message: '',
 
  });

  const serviceOptions = [
    "Emergency Plumbing",
    "Fire Sprinkler Installation",
    "Pipe Repair",
    "Water Heater Service",
    "Drain Cleaning",
    "Other Service"
  ];

  const timeOptions = [
    "Morning (8AM-12PM)",
    "Afternoon (12PM-5PM)",
    "Evening (5PM-9PM)",
    "Any Time"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

   const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const data = await axios.post('https://lead-genaration-backend.vercel.app/api/lead', formData);
      
      if (data.status === 200) {
        setLoading(false);

        e.target.reset();
        setFormData({
          name: '',
          phoneNumber: '',
          email: '',
          propertyAddress: '',
          city: '',
          state: '',
          county: '',
          zip: '',
          wellWater: '',
          tankSize: '',
          homeSize: '',
          stories: '',
          bestTimeToCall: '',
          serviceDate: '',
          serviceNeeded: '',
          message: '',
        });
        
        // Auto-hide success message after 5 seconds
 Swal.fire({
  title: "Success!",
  icon: "success",
    text: "   Thank You.  One of our authorized FLAMEQUENCHER Estimators will be contacted you soon...",
    background:"black",
    color:"white",
  draggable: true,
  confirmButtonColor:'#e60459 '
});
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.error(error?.message || "Something went wrong!");
    }
  };


  // hhlw
  return (
    <div className='bg-gradient-to-b from-black via-gray-900 to-black'> 

       {showSuccess && (
            <div className="fixed  inset-0 flex items-center justify-center z-50 ">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 max-w-md w-full mx-4 border border-gray-700 shadow-xl transform transition-all duration-500 scale-100 opacity-100">
                <div className="text-center">
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-teal-400 flex items-center justify-center animate-pulse">
                      <FiCheck className="text-white text-4xl" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4">Success!</h3>
                  <p className="text-gray-300 mb-6">
               Thank You.  One of our authorized FLAMEQUENCHER Estimators will be contacted you soon...
                  </p>
                  
                  <button
                    onClick={() => setShowSuccess(false)}
                    className="px-6 py-3 bg-gradient-to-r from-[#e60459] to-[#ff3366] text-white font-semibold rounded-lg hover:opacity-90 transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
      <div className='container bg-gradient-to-b from-black via-gray-900 to-black mx-auto'>
      <Toaster/>
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-1 text-sm font-semibold text-[#e60459] bg-gradient-to-b from-black via-gray-900 to-black rounded-full mb-4">
          Get Started
        </span>
        <h2 className="text-3xl text-white md:text-4xl font-bold text-gray-900 mb-4">
          Request Your <span className="text-[#e60459]">Service Now</span>
        </h2>
        <p className="text-lg text-gray-200">
          Fill out this quick form and we'll contact you within 30 minutes
        </p>
      </div>

      <section className="py-16 lg:flex items-center md:py-24 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className='flex-1'>
          <Image src={formImage} alt='form-img'/>
        </div>

        <div className="flex-1 mt-24 lg:mt-0">
          <div className="mx-auto">
            <div className="  bg-gradient-to-b from-black via-gray-900 to-black rounded-xl overflow-hidden border border-gray-600">
              <div className="bg-gradient-to-r from-[#e60459] to-[#ff3366] p-6 text-white">
                <h3 className="text-xl font-bold flex items-center">
                  <FiUser className="mr-2" /> Service Request Form
                </h3>
              </div>

              <form id='form' onSubmit={handleSubmit} className="p-6 text-white md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="relative">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-100 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                        placeholder="John Smith"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-100 mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        id="phone"
                        name="phoneNumber"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-100 mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  {/* Property Address */}
                  <div className="relative">
                    <label htmlFor="propertyAddress" className="block text-sm font-medium text-gray-100 mb-1">
                      Property Address *
                    </label>
                    <div className="relative">
                      <FiHome className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        id="propertyAddress"
                        name="propertyAddress"
                        required
                        value={formData.propertyAddress}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                        placeholder="123 Main St"
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div className="relative">
                    <label htmlFor="city" className="block text-sm font-medium text-gray-100 mb-1">
                      City *
                    </label>
                    <div className="relative">
                      <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        id="city"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                        placeholder="Los Angeles"
                      />
                    </div>
                  </div>

                  {/* State */}
                  <div className="relative">
                    <label htmlFor="state" className="block text-sm font-medium text-gray-100 mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      required
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                      placeholder="CA"
                    />
                  </div>
                  <div className="relative">
                    <label htmlFor="county" className="block text-sm font-medium text-gray-100 mb-1">
                       County *
                    </label>
                    <input
                      type="text"
                      id="county"
                      name="county"
                      required
                      value={formData.county}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                      placeholder="CA"
                    />
                  </div>

                  {/* Zip */}
                  <div className="relative">
                    <label htmlFor="zip" className="block text-sm font-medium text-gray-100 mb-1">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      id="zip"
                      name="zip"
                      required
                      value={formData.zip}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                      placeholder="90001"
                    />
                  </div>

                  {/* Well Water */}
                  <div className="relative">
                    <label htmlFor="wellWater" className="block  text-sm font-medium text-gray-100 mb-1">
                      Are you on well water? *
                    </label>
                    <select
                      id="wellWater"
                      name="wellWater"
                      required
                      value={formData.wellWater}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                    >
                      <option value="">Select</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                      <option value="Not sure">Not sure</option>
                    </select>
                  </div>

                  {/* Tank Size */}
                  <div className="relative">
                    <label htmlFor="tankSize" className="block text-sm font-medium text-gray-100 mb-1">
                      Size of Tank (if applicable)
                    </label>
                    <input
                      type="text"
                      id="tankSize"
                      name="tankSize"
                      value={formData.tankSize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                      placeholder="e.g. 50 gallons"
                    />
                  </div>

                  {/* Home Size */}
                  <div className="relative">
                    <label htmlFor="homeSize" className="block text-sm font-medium text-gray-100 mb-1">
                      Size of Home (Square Feet) *
                    </label>
                    <input
                      type="text"
                      id="homeSize"
                      name="homeSize"
                      required
                      value={formData.homeSize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                      placeholder="e.g. 2000"
                    />
                  </div>

                  {/* Stories */}
                  <div className="relative">
                    <label htmlFor="stories" className="block text-sm font-medium text-gray-100 mb-1">
                      Number of Stories *
                    </label>
                    <select
                      id="stories"
                      name="stories"
                      required
                      value={formData.stories}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                    >
                      <option value="">Select</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3+">3+</option>
                    </select>
                  </div>

                  {/* Best Time to Call */}
                  <div className="relative">
                    <label htmlFor="bestTimeToCall" className="block text-sm font-medium text-gray-100 mb-1">
                      Best Time to Call *
                    </label>
                    <select
                      id="bestTimeToCall"
                      name="bestTimeToCall"
                      required
                      value={formData.bestTimeToCall}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                    >
                      {timeOptions.map((time, index) => (
                        <option key={index} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>

                  {/* Service Date */}
                  {/* <div className="relative">
                    <label htmlFor="serviceDate" className="block text-sm font-medium text-gray-100 mb-1">
                      Preferred Service Date
                    </label>
                    <div className="relative">
                      <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        id="serviceDate"
                        name="serviceDate"
                        value={formData.serviceDate}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                      />
                    </div>
                  </div> */}

                  {/* Service Needed */}
                  {/* <div className="relative">
                    <label htmlFor="serviceNeeded" className="block text-sm font-medium text-gray-100 mb-1">
                      Service Needed *
                    </label>
                    <div className="relative">
                      <select
                        id="serviceNeeded"
                        name="serviceNeeded"
                        required
                        value={formData.serviceNeeded}
                        onChange={handleChange}
                        className="appearance-none pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                      >
                        <option value="">Select a service</option>
                        {serviceOptions.map((service, index) => (
                          <option key={index} value={service}>{service}</option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div> */}
                </div>

                {/* Message */}
                <div className="mt-6">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-100 mb-1">
                    Additional Details
                  </label>
                  <div className="relative">
                    <FiMessageSquare className="absolute left-3 top-3 text-gray-400" />
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e60459] focus:border-[#e60459] transition-all"
                      placeholder="Describe your plumbing issue or special requests..."
                    ></textarea>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-8">
                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-gradient-to-r birthstone from-[#e60459] cursor-pointer to-[#ff3366] hover:from-[#ff3366] hover:to-[#e60459] text-white font-bold rounded-lg transition-all duration-300 transform"
                  >
               {
                loading ? "loading..." : "Request Service Now"
               }
                  </button>
                </div>

                {/* Privacy Note */}
                <p className="mt-4 text-sm text-gray-500 text-center">
                  We respect your privacy. Your information will not be shared.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
}

