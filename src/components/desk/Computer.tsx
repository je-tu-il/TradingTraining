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
    <div className="flex flex-col items-center w-full max-w-[440px] mx-auto">
      {/* Monitor */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ouvrir le terminal financier pour la session du ${sessionDate}`}
        className="relative group cursor-pointer text-left w-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF88] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
      >
        {/* Monitor Frame */}
        <div className="w-full h-[270px] sm:h-[310px] bg-slate-800 rounded-lg p-3.5 sm:p-4 shadow-2xl border-b-8 border-slate-950 border-r-4 relative transform transition-transform duration-200 group-hover:scale-[1.02]">
          {/* Inner Bezel */}
          <div className="w-full h-full bg-slate-900 rounded border border-slate-700 p-2">
            {/* Screen */}
            <div className="w-full h-full bg-[#07150C] rounded-sm overflow-hidden relative border border-slate-800 p-3.5 sm:p-4 font-mono text-[#00FF88] text-xs sm:text-sm shadow-[inset_0_0_24px_rgba(0,0,0,0.85)] flex flex-col justify-between">
              {/* Scanline Effect */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-10 opacity-40"
              />

              {/* Flicker Overlay on Hover */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#00FF88]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-screen z-20"
              />

              {/* Terminal Content */}
              <div className="relative z-0 space-y-1.5">
                <div className="opacity-85">&gt; TERMINAL FINANCIER v2.4.1</div>
                <div className="opacity-85">&gt; SYSTÈME PRÊT</div>
                <div className="opacity-85">&gt; Session: {sessionDate}</div>
                <div className="opacity-85">&gt; Statut: Connecté</div>
              </div>

              <div className="relative z-0 text-center py-2 px-2 rounded bg-[#00FF88]/10 border border-[#00FF88]/30 text-sm sm:text-base font-bold tracking-wide group-hover:bg-[#00FF88]/20 group-hover:text-white transition-colors duration-200">
                CLIQUEZ POUR OUVRIR LE TERMINAL
              </div>

              <div className="relative z-0 flex items-center">
                <span>&gt;&nbsp;</span>
                <span
                  aria-hidden="true"
                  className={`w-2 h-4 bg-[#00FF88] inline-block transition-opacity ${
                    blink ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Brand/Logo Area */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <span className="text-[10px] text-slate-400 font-bold tracking-widest">TRADE-TECH</span>
          </div>

          {/* LED Indicator */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 right-4 w-2 h-2 rounded-full bg-[#00FF88] shadow-[0_0_6px_#00FF88] animate-pulse"
          />
        </div>

        {/* Monitor Stand */}
        <div aria-hidden="true" className="w-20 sm:w-24 h-12 sm:h-14 bg-slate-800 mx-auto border-x-4 border-slate-950 flex justify-center">
          <div className="w-12 sm:w-16 h-full bg-slate-700 border-x-2 border-slate-600 opacity-25" />
        </div>

        {/* Monitor Base */}
        <div aria-hidden="true" className="w-52 sm:w-64 h-5 bg-slate-800 mx-auto rounded-t-sm shadow-xl border-b-4 border-slate-950" />
      </button>

      {/* Keyboard */}
      <div
        aria-hidden="true"
        className="hidden sm:block w-[360px] lg:w-[400px] h-[108px] bg-slate-800 rounded mt-3 shadow-xl border-b-8 border-slate-950 border-r-4 p-2 transform rotate-1"
      >
        <div className="w-full h-full bg-slate-900 rounded p-1.5 grid grid-rows-5 gap-1">
          {Array.from({ length: 5 }).map((_, rowIndex) => (
            <div key={rowIndex} className="flex gap-1 justify-center">
              {Array.from({ length: rowIndex === 4 ? 6 : 14 }).map((_, colIndex) => (
                <div
                  key={colIndex}
                  className={`bg-slate-700 rounded-sm shadow-sm border-b-2 border-slate-800 ${
                    rowIndex === 4 && colIndex === 2 ? 'w-44' : 'w-5'
                  } h-full`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
