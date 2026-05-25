import React, { useState } from 'react';
import MainMapPage from './components/MainMapPage';
import VideoPage from './components/VideoPage';
import InfoPage from './components/InfoPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState('map');

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-gray-900 flex flex-col font-sans antialiased justify-between">
      <div>
        <div className="bg-purple-900 text-purple-100 text-[11px] py-1.5 text-center font-bold tracking-wide">
          🌿 Foraging Safely: Cross-reference public land asset registries before harvesting wild produce.
        </div>

        <header className="bg-white/90 backdrop-blur-md sticky top-0 z-[2000] border-b border-gray-100 px-4 sm:px-8 py-3.5 flex flex-col sm:flex-row justify-between items-center gap-3 shadow-sm">
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => setActiveTab('map')}>
            <span className="w-7 h-7 rounded-lg bg-purple-700 flex items-center justify-center text-white font-black text-sm shadow-sm">E</span>
            <span className="text-xl font-black tracking-tight bg-gradient-to-r from-gray-900 to-purple-950 bg-clip-text text-transparent">EasySeek</span>
          </div>
          
          <nav className="flex items-center gap-1 bg-gray-100/70 p-1 rounded-xl border border-gray-200/30">
            {[
              { id: 'map', label: 'Home' },
              { id: 'tutorial', label: 'Tutorial Video' },
              { id: 'tips', label: 'Learn / Tips' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all duration-150 ${
                  activeTab === tab.id 
                    ? 'bg-white text-purple-700 shadow-sm ring-1 ring-black/5' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/40'
                } focus:outline-none focus:ring-2 focus:ring-purple-600`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </header>

        <main className="flex-1 flex flex-col">
          {activeTab === 'map' && <MainMapPage />}
          {activeTab === 'tutorial' && <VideoPage />}
          {activeTab === 'tips' && <InfoPage />}
          {activeTab === 'about' && <AboutPage />}
          {activeTab === 'contact' && <ContactPage />}
        </main>
      </div>

      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;