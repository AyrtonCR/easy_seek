import React from 'react';

function Footer({ setActiveTab }) {
  return (
    <footer className="bg-white border-t border-gray-100 px-4 sm:px-8 py-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-6 text-xs font-semibold">
        
        {/* Brand Block Column */}
        <div className="space-y-1.5 max-w-xs">
          <div className="flex items-center space-x-2">
            <span className="w-5 h-5 rounded-md bg-purple-700 flex items-center justify-center text-white font-black text-[10px]">E</span>
            <span className="text-sm font-black tracking-tight text-gray-900">EasySeek</span>
          </div>
          <p className="text-[11px] font-medium text-gray-400 leading-normal">
            An interactive media mapping prototype for community foraging in Christchurch, NZ.
          </p>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:items-center gap-x-6 gap-y-2 text-gray-500 font-bold">
          <button 
            onClick={() => { setActiveTab('map'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            className="text-left hover:text-purple-700 transition-colors focus:outline-none focus:underline"
          >
            Home Map
          </button>
          <button 
            onClick={() => { setActiveTab('tutorial'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            className="text-left hover:text-purple-700 transition-colors focus:outline-none focus:underline"
          >
            Tutorial Video
          </button>
          <button 
            onClick={() => { setActiveTab('tips'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            className="text-left hover:text-purple-700 transition-colors focus:outline-none focus:underline"
          >
            Learn / Tips
          </button>
          <button 
            onClick={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            className="text-left hover:text-purple-700 transition-colors focus:outline-none focus:underline"
          >
            About Us
          </button>
          <button 
            onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            className="text-left hover:text-purple-700 transition-colors focus:outline-none focus:underline"
          >
            Contact
          </button>
        </div>

    

      </div>

      <div className="max-w-7xl mx-auto mt-5 pt-4 border-t border-gray-100 flex justify-between items-center text-[10px] font-bold text-gray-400">
        <span>© {new Date().getFullYear()} EasySeek Systems. All Rights Reserved.</span>
        <span className="text-gray-300 font-medium">Christchurch, NZ</span>
      </div>
    </footer>
  );
}

export default Footer;