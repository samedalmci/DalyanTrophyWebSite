 import IMAGE_RIGHT from '../../assets/Villas.png';


export default function VillaSide(setHoveredSide, hoveredSide) {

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


}