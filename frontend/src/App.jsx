import { useState } from 'react';

const IMAGE_LEFT = '/src/assets/SuvCars.png';
const IMAGE_RIGHT = '/src/assets/Villas.png';

export default function App() {
  const [hoveredSide, setHoveredSide] = useState(null);

  return (
    <div className="flex h-screen relative overflow-hidden">
      
      {/* SOL TARAF - Safari */}
      <div
        className={`relative flex items-center justify-center bg-cover bg-center cursor-pointer transition-all duration-500 ease-in-out
          ${hoveredSide === 'safari' ? 'flex-[1.15]' : hoveredSide === 'villa' ? 'flex-[0.85]' : 'flex-1'}`}
        style={{ 
          backgroundImage: `linear-gradient(135deg, #1A2E35 0%, #0D1B1E 100%)` 
        }}
        onMouseEnter={() => setHoveredSide('safari')}
        onMouseLeave={() => setHoveredSide(null)}
      >
        {/* Arka plan resmi */}
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500
            ${hoveredSide === 'safari' ? 'opacity-40' : 'opacity-25'}`}
          style={{ backgroundImage: `url(${IMAGE_LEFT})` }}
        ></div>

        {/* İçerik */}
        <div className="relative z-10 text-center text-white p-8 max-w-md">
          {/* İkon */}
          <div className={`w-20 h-20 mx-auto mb-8 border-2 rounded-full flex items-center justify-center transition-all duration-400
            ${hoveredSide === 'safari' ? 'border-white scale-110' : 'border-white/30'}`}>
            <svg className="w-9 h-9 stroke-white fill-none stroke-[1.5]" viewBox="0 0 24 24">
              <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M5 17H3v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0H9m-6-6h15m-6 0V6"/>
            </svg>
          </div>

          {/* Başlık */}
          <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl tracking-widest mb-4">
            BRUM BRUMM <span className="text-orange-500">SAFARI</span>
          </h2>

          {/* Alt başlık */}
          <p className="font-['Covered_By_Your_Grace'] text-xl text-white/80 mb-6">
            Where the adventure begins!
          </p>

          {/* Açıklama */}
          <p className="text-white/60 text-sm leading-relaxed mb-8">
            Experience thrilling off-road adventures through Dalyan's breathtaking mountains, forests, and hidden beaches.
          </p>

          {/* Buton */}
          <button className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/50 text-white text-sm font-semibold tracking-widest uppercase transition-all duration-400 hover:bg-orange-500 hover:border-orange-500">
            Explore Safari Tours →
          </button>
        </div>
      </div>

      {/* SAĞ TARAF - Villa */}
      <div
        className={`relative flex items-center justify-center bg-cover bg-center cursor-pointer transition-all duration-500 ease-in-out
          ${hoveredSide === 'villa' ? 'flex-[1.15]' : hoveredSide === 'safari' ? 'flex-[0.85]' : 'flex-1'}`}
        style={{ 
          backgroundImage: `linear-gradient(135deg, #1E5F74 0%, #2C3E50 100%)` 
        }}
        onMouseEnter={() => setHoveredSide('villa')}
        onMouseLeave={() => setHoveredSide(null)}
      >
        {/* Arka plan resmi */}
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500
            ${hoveredSide === 'villa' ? 'opacity-40' : 'opacity-25'}`}
          style={{ backgroundImage: `url(${IMAGE_RIGHT})` }}
        ></div>

        {/* İçerik */}
        <div className="relative z-10 text-center text-white p-8 max-w-md">
          {/* İkon */}
          <div className={`w-20 h-20 mx-auto mb-8 border-2 rounded-full flex items-center justify-center transition-all duration-400
            ${hoveredSide === 'villa' ? 'border-white scale-110' : 'border-white/30'}`}>
            <svg className="w-9 h-9 stroke-white fill-none stroke-[1.5]" viewBox="0 0 24 24">
              <path d="M3 21l18 0M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/>
            </svg>
          </div>

          {/* Başlık */}
          <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl tracking-widest mb-4">
            LUXURY <span className="text-amber-400">VILLAS</span>
          </h2>

          {/* Alt başlık */}
          <p className="font-['Covered_By_Your_Grace'] text-xl text-white/80 mb-6">
            Your home away from home
          </p>

          {/* Açıklama */}
          <p className="text-white/60 text-sm leading-relaxed mb-8">
            Discover stunning private villas with pools, sea views, and premium amenities for your perfect Dalyan getaway.
          </p>

          {/* Buton */}
          <button className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/50 text-white text-sm font-semibold tracking-widest uppercase transition-all duration-400 hover:bg-amber-400 hover:border-amber-400 hover:text-gray-900">
            Browse Villas →
          </button>
        </div>
      </div>

    </div>
  );
}