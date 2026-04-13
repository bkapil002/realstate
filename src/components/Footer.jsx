import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const navy = '#102348';

  return (
    <footer style={{ background: navy }} className="text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-8">

          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-medium text-sm">JD</span>
              </div>
              <h3 className="text-white font-medium text-lg">JD Real Estate</h3>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-sm">
              Your trusted partner in finding premium properties and real estate solutions in Punjab.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-medium mb-5">Get in Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-white/40 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-white/70 hover:text-white transition">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-white/40 flex-shrink-0" />
                <a href="mailto:info@jdrealestate.com" className="text-white/70 hover:text-white transition">
                  info@jdrealestate.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={15} className="text-white/40 flex-shrink-0" />
                <span className="text-white/70">Ludhiana, Punjab</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-white/30">© 2024 JD Real Estate. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#" className="text-white/40 hover:text-white/70 transition">Privacy Policy</a>
              <a href="#" className="text-white/40 hover:text-white/70 transition">Terms & Conditions</a>
              <a href="#" className="text-white/40 hover:text-white/70 transition">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;