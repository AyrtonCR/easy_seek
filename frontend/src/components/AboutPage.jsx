import React from 'react';
import FruitImage from '../assets/fruit.jpg'


function AboutPage() {
  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900">EasySeek</h2>
        <h3 className="text-lg font-bold text-purple-700 tracking-wide uppercase">Christchurch Fruit Foraging Map</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mt-6">
        <div className="bg-gray-200 rounded-3xl min-h-[300px] lg:min-h-full overflow-hidden shadow-md relative group order-last lg:order-first border border-gray-100">
          <img 
            src={FruitImage}
            alt="Harvesting fresh berries across urban orchards in Christchurch" 
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentNode.classList.add('flex', 'items-center', 'justify-center', 'p-12', 'text-gray-400', 'font-bold', 'text-sm');
              e.target.parentNode.innerHTML = '📸 [Placeholder: Inject Your About Page Image Asset Here]';
            }}
          />
        </div>
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">
              I’m a 3rd-year IT student in Christchurch, transforming how we navigate the Garden City’s urban orchard. This app isn’t just code—it’s the result of a rigorous, multi-stage development process designed to ensure a seamless experience for local foragers.
            </p>
            <p className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">
              I’ve prioritized a <strong className="text-purple-700 font-bold">"test-early"</strong> philosophy to move from messy ideas to a polished MERN stack app:
            </p>
          </div>

          <ul className="space-y-4 text-sm sm:text-base text-gray-600 font-medium pl-1">
            <li className="flex items-start gap-3">
              <span className="text-purple-600 mt-1 text-xs">◆</span>
              <span><strong className="text-gray-900 font-bold">Ideation:</strong> Started with paper prototyping and Excalidraw to rapidly test user flows and logic before writing a single line of code.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-600 mt-1 text-xs">◆</span>
              <span><strong className="text-gray-900 font-bold">Design:</strong> Iterated through high-fidelity mocks in Figma, refining the UI based on visual usability.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-600 mt-1 text-xs">◆</span>
              <span><strong className="text-gray-900 font-bold">Development:</strong> Built in VS Code using the MERN stack, with continuous debugging and functional testing at every stage of the build.</span>
            </li>
          </ul>

          <p className="text-xs sm:text-sm text-gray-400 font-semibold pt-2 italic border-t border-gray-100">
            This structured approach ensures that whether you're deep in the Red Zone or exploring your own block, the tech stays out of the way of the harvest.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;