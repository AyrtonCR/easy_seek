import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MainMapPage() {
  const [trees, setTrees] = useState([]);
  const [selectedTree, setSelectedTree] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [ripeOnly, setRipeOnly] = useState(false);

  const chchPosition = [-43.5320, 172.6362];
  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    fetch(`${API_BASE}/api/trees`)
      .then(res => res.json())
      .then(data => setTrees(data))
      .catch(err => console.error("API Error:", err));
  }, [API_BASE]);

  const filteredTrees = trees.filter(tree => {
    const matchesSearch = tree.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tree.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'All' || tree.type === typeFilter;
    const matchesRipe = !ripeOnly || tree.status === 'Ripe';
    return matchesSearch && matchesType && matchesRipe;
  });

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900">EasySeek</h2>
        <h3 className="text-lg font-bold text-purple-700 tracking-wide uppercase">Christchurch's Fruit Foraging Map</h3>
        <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
          Forage and find fresh healthy fruit trees all around Christchurch, simply search a fruit tree name or filter for different trees below.
        </p>
      </div>

      <div className="relative w-full h-[50vh] sm:h-[55vh] lg:h-[600px] bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:block">
        
        <div className="p-4 md:absolute md:top-4 md:left-4 md:right-4 z-[1000] flex flex-col md:flex-row gap-3 pointer-events-none">
          <div className="w-full md:w-80 pointer-events-auto shadow-md rounded-2xl">
            <div className="relative flex items-center">
              <span className="absolute left-4 text-gray-400 text-sm">🔍</span>
              <input
                type="text"
                placeholder="Type a fruit tree name here ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-2xl text-sm font-semibold shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all"
              />
            </div>
          </div>

          <div className="md:ml-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pointer-events-auto">
            <label className="flex items-center space-x-3 bg-white/95 backdrop-blur-sm px-5 py-3.5 border border-gray-200 rounded-2xl shadow-sm text-sm font-bold text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="checkbox"
                checked={ripeOnly}
                onChange={(e) => setRipeOnly(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 border-gray-300 focus:ring-purple-500"
              />
              <span>Ripe Only</span>
            </label>

            <div className="shadow-sm rounded-2xl min-w-[180px] bg-[#F3E8FF] border border-purple-200 relative flex items-center">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full pl-4 pr-10 py-3.5 bg-transparent rounded-2xl text-sm font-bold text-purple-900 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="All">Filter by ..</option>
                <option value="Citrus">Citrus Varieties</option>
                <option value="Stone Fruit">Stone Fruits</option>
                <option value="Berry">Berries</option>
              </select>
              <span className="absolute right-4 pointer-events-none text-purple-800 text-xs">▼</span>
            </div>
          </div>
        </div>

        <div className="flex-1 md:absolute md:inset-0 z-0">
          <MapContainer center={chchPosition} zoom={13} style={{ height: '100%', width: '100%' }} zoomControl={false}>
            <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {filteredTrees.map((tree) => (
              <Marker key={tree._id} position={[tree.lat, tree.lng]} eventHandlers={{ click: () => setSelectedTree(tree) }} />
            ))}
          </MapContainer>
        </div>

        {selectedTree && (
          <div className="p-4 md:absolute md:bottom-6 md:left-6 z-[1000] w-full md:w-[340px] pointer-events-none">
            <div className="bg-[#F6F0FC]/95 backdrop-blur-md border border-purple-200 rounded-3xl p-6 shadow-2xl pointer-events-auto space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center text-base">📍</div>
                <span className={`text-xs font-black tracking-wider uppercase px-3 py-1 rounded-full ${
                  selectedTree.status === 'Ripe' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  • {selectedTree.status}
                </span>
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-gray-950 tracking-tight">{selectedTree.name}</h4>
                <p className="text-xs font-bold text-gray-500 mt-1">Location: {selectedTree.address}</p>
              </div>
              <div className="text-[11px] font-bold text-gray-400 pt-2 border-t border-purple-200/50 flex justify-between">
                <span>Verified Asset Logs</span>
                <span>{selectedTree.lastUpdated}</span>
              </div>
              <button 
                onClick={() => setSelectedTree(null)}
                className="w-full bg-white hover:bg-purple-50 text-purple-700 text-xs font-extrabold py-3 rounded-xl border border-purple-200 shadow-sm transition-all"
              >
                Clear Selection
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MainMapPage;