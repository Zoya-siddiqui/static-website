import React from 'react';
import logo from '../assets/logo.png'

const MinimalFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white  text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
           <img src={logo} alt="" className='w-[30%] mb-4' />
            <p className="text-gray-800 text-sm mb-4">
              Professional landscaping and outdoor construction services in Melbourne.
            </p>
            <div className="text-gray-800 text-sm">
          info@blackstonebuild.com.au
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <div className="space-y-2 text-sm text-gray-800">
              <div>Landscaping</div>
              <div>Paving</div>
              <div>Decking</div>
              <div>Retaining Walls</div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="space-y-2 text-sm text-gray-800">
              <div>About Us</div>
              <div>Projects</div>
              <div>Contact</div>
              <div>Get Quote</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-800 text-sm">
          © {currentYear} Blackstone Build and Home Improvement Pty Ltd
        </div>
      </div>
    </footer>
  );
};

export default MinimalFooter;