import React, { useState, useEffect } from 'react';

interface ComputerProps {
  onOpen: () => void;
  sessionDate: string;
}

export default function Computer({ onOpen, sessionDate }: ComputerProps) {
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute right-12 bottom-12 flex flex-col items-center">
      {/* Monitor */}
      <div 
        onClick={onOpen}
        className="relative group cursor-pointer"
      >
        {/* Monitor Frame */}
        <div className="w-[450px] h-[320px] bg-gray-800 rounded-lg p-4 shadow-2xl border-b-8 border-gray-900 border-r-4 relative transform transition-transform hover:scale-[1.02]">
          
          {/* Inner Bezel */}
          <div className="w-full h-full bg-gray-900 rounded border border-gray-700 p-2">
            
            {/* Screen */}
            <div className="w-full h-full bg-[#0a1a0f] rounded-sm overflow-hidden relative border border-gray-800 p-4 font-mono text-[#4af626] text-sm shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
              
              {/* Scanline Effect */}
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-10 opacity-40"></div>
              
              {/* Flicker Overlay on Hover */}
              <div className="absolute inset-0 bg-[#4af626]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-screen z-20"></div>

              {/* Terminal Content */}
              <div className="relative z-0">
                <div className="mb-2 opacity-80">&gt; TERMINAL FINANCIER v2.4.1</div>
                <div className="mb-2 opacity-80">&gt; SYSTÈME PRÊT</div>
                <div className="mb-2 opacity-80">&gt; Session: {sessionDate}</div>
                <div className="mb-4 opacity-80">&gt; Statut: Connecté</div>
                
                <div className="text-center mt-12 animate-pulse text-lg group-hover:text-white transition-colors duration-300">
                  CLIQUEZ POUR OUVRIR LE TERMINAL
                </div>
                
                <div className="mt-8 flex items-center">
                  <span>&gt; </span>
                  <span className={`w-2 h-4 bg-[#4af626] ml-1 ${blink ? 'opacity-100' : 'opacity-0'}`}></span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Brand/Logo Area */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <div className="text-[10px] text-gray-500 font-bold tracking-widest">TRADE-TECH</div>
          </div>

          {/* LED Indicator */}
          <div className="absolute bottom-3 right-4 w-2 h-2 rounded-full bg-[#4af626] shadow-[0_0_5px_#4af626] animate-pulse"></div>
        </div>
        
        {/* Monitor Stand */}
        <div className="w-24 h-16 bg-gray-800 mx-auto border-x-4 border-gray-900 flex justify-center">
          <div className="w-16 h-full bg-gray-700 border-x-2 border-gray-600 opacity-20"></div>
        </div>
        
        {/* Monitor Base */}
        <div className="w-64 h-6 bg-gray-800 mx-auto rounded-t-sm shadow-xl border-b-4 border-gray-900"></div>
      </div>

      {/* Keyboard */}
      <div className="w-[400px] h-[120px] bg-gray-800 rounded mt-4 shadow-xl border-b-8 border-gray-900 border-r-4 p-2 transform rotate-1 perspective-1000 rotate-x-12">
        <div className="w-full h-full bg-gray-900 rounded p-1 grid grid-rows-5 gap-1">
          {/* Simple keyboard rows representation */}
          {Array.from({ length: 5 }).map((_, rowIndex) => (
            <div key={rowIndex} className="flex gap-1 justify-center">
              {Array.from({ length: rowIndex === 4 ? 6 : 14 }).map((_, colIndex) => (
                <div 
                  key={colIndex} 
                  className={`bg-gray-700 rounded-sm shadow-sm border-b-2 border-gray-800 ${rowIndex === 4 && colIndex === 2 ? 'w-48' : 'w-5'} h-full`}
                ></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
