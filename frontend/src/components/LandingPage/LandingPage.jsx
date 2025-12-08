import React from 'react';
import { useState } from 'react';
import SafariSide from './SafariSide';
import VillaSide from './VillaSide';



export default function LandingPage() {
    const [hoveredSide, setHoveredSide] = useState(null);
    return (
        
    <div className="flex h-screen relative overflow-hidden">
      
      {/* SOL TARAF - Safari */}
        <SafariSide hoveredSide={hoveredSide} setHoveredSide={setHoveredSide} />

      {/* SAĞ TARAF - Villa */}      
        <VillaSide  hoveredSide={hoveredSide} setHoveredSide={setHoveredSide}  />

    </div>

    );
}