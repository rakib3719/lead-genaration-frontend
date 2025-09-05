import React from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="text-[#e60459] birthstone">FlameQuencher</span>
            </h3>
            <p className="text-gray-400 mb-6">
              Serving the entire United States from beautiful Templeton, CA.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=61579722980970" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#e60459] transition-colors">
                <FaFacebook className="w-6 h-6" />
              </a>
              <a href="https://x.com/flamequencher" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#e60459] transition-colors">
                <FaXTwitter className="w-6 h-6" />
              </a>
              <a href="https://www.instagram.com/flamequencher/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#e60459] transition-colors">
                <FaInstagram className="w-6 h-6" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#e60459] transition-colors">
                <FaLinkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* ’ll need a few emails with it. 
support@flamequencher.com   (client support)  
f
 inance@flamequencher.com  (billing ques ons) 
inquiries@flamequencher.com  (Public inquiries) 
John@flamequencher.com 
Leads@flamequencher (this should get a cc of each lead sent) */}

          {/* Contact & Email Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2">Contact & Email</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaEnvelope className="text-[#e60459] mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Inquiry Email</p>
                  <a href="mailto:info@flamequencher.com" className="font-medium hover:text-[#e60459] transition-colors">inquiries@flamequencher.com </a>
                </div>
              </li>
              <li className="flex items-start">
                <FaEnvelope className="text-[#e60459] mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Support Email</p>
                  <a href="mailto:support@flamequencher.com" className="font-medium hover:text-[#e60459] transition-colors">support@flamequencher.com</a>
                </div>
              </li>
              <li className="flex items-start">
                <FaEnvelope className="text-[#e60459] mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Finance Email</p>
                  <a href="mailto:marketing@flamequencher.com" className="font-medium hover:text-[#e60459] transition-colors">finance@flamequencher.com</a>
                </div>
              </li>
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-[#e60459] mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Headquarters</p>
                  <p>Templeton, CA, USA</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2025 FlameQuencher ™. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="/policy" className="text-gray-500 hover:text-[#e60459] transition-colors text-sm">Privacy Policy</a>
            <a href="/terms" className="text-gray-500 hover:text-[#e60459] transition-colors text-sm">Terms of Service</a>
            <a href="#form" className="text-gray-500 hover:text-[#e60459] transition-colors text-sm"> Contact FlameQuencher</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
