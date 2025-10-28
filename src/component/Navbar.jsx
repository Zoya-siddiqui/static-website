import React, { useState } from 'react';
import logo from '../assets/logo.png'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2 ">
          <div className="flex-shrink-0 flex items-center">
          <img src={logo} alt="" className='w-[50%]' />
          </div>

          <div className="hidden  md:flex items-center space-x-4">
         
            <a
              href="#"
              className="text-gray-600 hover:text-[#8cc63f] px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-[#8cc63f] px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              About Us
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-[#8cc63f] px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Services
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-[#8cc63f] px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Contact Us
            </a>
          
          </div>
            <button className="hidden myfont md:flex h-fit bg-[#8cc63f] hover:bg-[#7ab02e] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200">
              Get a Free Quote
            </button>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-[#8cc63f] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#8cc63f]"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
          <a
            href="#"
            className="text-gray-600 hover:text-[#8cc63f] block px-3 py-2 rounded-md text-base font-medium"
          >
            Home
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-[#8cc63f] block px-3 py-2 rounded-md text-base font-medium"
          >
            About Us
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-[#8cc63f] block px-3 py-2 rounded-md text-base font-medium"
          >
            Services
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-[#8cc63f] block px-3 py-2 rounded-md text-base font-medium"
          >
            Contact Us
          </a>
          <button className="w-full bg-[#8cc63f] hover:bg-[#7ab02e] text-white px-4 py-2 rounded-md text-base font-medium mt-2">
            Get a Free Quote
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;