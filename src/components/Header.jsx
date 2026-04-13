import React from 'react';
import { Phone } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: '#102348' }}
            >
              <span className="text-white font-medium text-base">JD</span>
            </div>
            <h1 className="text-lg sm:text-xl font-medium text-gray-900">JD Real Estate</h1>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* <a
              href="tel:+919876543210"
              className="text-sm sm:text-base font-medium hidden sm:block"
              style={{ color: '#102348' }}
            >
              +91 98765 43210
            </a> */}
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 text-white text-sm font-medium px-3 sm:px-4 py-2 rounded-lg transition hover:opacity-85"
              style={{ background: '#102348' }}
            >
              <Phone size={15} />
              <span className="hidden sm:inline">Contact us</span>
            </a>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;