import React from 'react';
import GirlPickingImage from '../assets/girl_picking.jpg'


function InfoPage() {
  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900">EasySeek</h2>
        <h3 className="text-lg font-bold text-purple-700 tracking-wide uppercase">Christchurch Fruit Foraging Map</h3>
        <p className="text-purple-600 font-bold text-sm">🍇 Grow your knowledge around Fruit Foraging by learning about seasons and specific fruit information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mt-6">
        
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm flex flex-col justify-center space-y-6">
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
            Christchurch is often called the <strong className="text-gray-900 font-bold">"Garden City,"</strong> and for good reason. Between public parks, the Red Zone, and overhanging residential branches, there is a literal bounty of free food if you know where to look.
          </p>
          
          <div className="space-y-4 text-sm sm:text-base">
            <p className="text-gray-600 leading-relaxed">
              <strong className="text-gray-900 font-extrabold block text-base mb-0.5">Summer</strong>
              Stone fruit (Plums, Peaches, Cherries), Berries North Canterbury, Red Zone, Residential fringes.
            </p>
            <p className="text-gray-600 leading-relaxed">
              <strong className="text-gray-900 font-extrabold block text-base mb-0.5">Autumn</strong>
              Apples, Pears, Walnuts, Feijoas Riccarton, Christchurch Botanic Gardens (outer edges).
            </p>
            <p className="text-gray-600 leading-relaxed">
              <strong className="text-gray-900 font-extrabold block text-base mb-0.5">Winter</strong>
              Lemons, Limes, Grapefruit Fendalton, Merivale (older residential areas).
            </p>
            <p className="text-gray-600 leading-relaxed">
              <strong className="text-gray-900 font-extrabold block text-base mb-0.5">Spring</strong>
              Loquats, Elderflower Along the Heathcote River.
            </p>
          </div>
        </div>

        <div className="bg-gray-200 rounded-3xl min-h-[300px] lg:min-h-full overflow-hidden shadow-md relative group border border-gray-100">
          <img 
            src={GirlPickingImage} 
            alt="Local community garden fruit orchard harvesting paths" 
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentNode.classList.add('flex', 'items-center', 'justify-center', 'p-12', 'text-gray-400', 'font-bold', 'text-sm');
              e.target.parentNode.innerHTML = '📸 [Placeholder: Inject Your Local Foraging Image Asset Here]';
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default InfoPage;