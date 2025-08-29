import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="text-[#e60459] birthstone">FlameQuencher
</span>
         
            </h3>
            <p className="text-gray-400 mb-6">
              Providing premium plumbing and fire protection services across California with 24/7 emergency support and guaranteed satisfaction.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#e60459] transition-colors">
                <FaFacebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e60459] transition-colors">
                <FaTwitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e60459] transition-colors">
                <FaInstagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e60459] transition-colors">
                <FaLinkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
       <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaPhone className="text-[#e60459] mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">24/7 Emergency Line</p>
                  <a href="tel:+18005551234" className="font-medium hover:text-[#e60459] transition-colors">(800) 555-1234</a>
                </div>
              </li>
              <li className="flex items-start">
                <FaEnvelope className="text-[#e60459] mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Email Us</p>
                  <a href="mailto:contact@californiaplumbingpros.com" className="font-medium hover:text-[#e60459] transition-colors">contact@californiaplumbingpros.com</a>
                </div>
              </li>
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-[#e60459] mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Headquarters</p>
                  <p>123 Plumbing Way, Los Angeles, CA 90001</p>
                </div>
              </li>
            </ul>
          </div>

     

          {/* Contact Info */}
       
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} California Plumbing Pros. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-[#e60459] transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-[#e60459] transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-[#e60459] transition-colors text-sm">Licenses</a>
          </div>
        </div>
      </div>
    </footer>
  );
}