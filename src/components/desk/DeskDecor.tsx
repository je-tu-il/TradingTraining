import React from 'react';

export const CoffeeCup = () => (
  <div className="absolute left-[10%] top-[40%] w-20 h-20">
    <div className="relative w-full h-full">
      {/* Steam */}
      <svg className="absolute -top-8 left-4 w-8 h-12 opacity-50" viewBox="0 0 24 24">
        <path d="M12,2 c0,0 -4,4 -2,8 c2,4 -2,8 -2,8" fill="none" stroke="#e5e7eb" strokeWidth="2" className="animate-[wiggle_2s_ease-in-out_infinite]" strokeLinecap="round"/>
        <path d="M18,4 c0,0 -3,3 -1,7 c2,4 -1,7 -1,7" fill="none" stroke="#e5e7eb" strokeWidth="1.5" className="animate-[wiggle_2s_ease-in-out_infinite_0.5s]" strokeLinecap="round"/>
      </svg>
      {/* Mug Body */}
      <div className="absolute bottom-0 w-16 h-16 bg-white rounded-b-xl border-4 border-gray-200 shadow-xl overflow-hidden">
        <div className="w-full h-full bg-gradient-to-tr from-gray-100 to-white"></div>
        <div className="absolute top-2 w-full h-1 bg-gray-200 opacity-50"></div>
      </div>
      {/* Handle */}
      <div className="absolute right-0 bottom-4 w-6 h-8 border-4 border-gray-200 border-l-0 rounded-r-lg"></div>
      {/* Shadow */}
      <div className="absolute -bottom-2 -right-2 w-20 h-6 bg-black/20 rounded-[50%] blur-sm -z-10"></div>
    </div>
  </div>
);

export const DeskLamp = () => (
  <div className="absolute left-[5%] top-[10%] w-32 h-48 -z-0">
    <div className="relative w-full h-full">
      {/* Base */}
      <div className="absolute bottom-0 left-4 w-24 h-6 bg-gray-800 rounded-t-full shadow-lg border-b-4 border-gray-900"></div>
      {/* Arm */}
      <div className="absolute bottom-4 left-14 w-3 h-32 bg-gray-700 origin-bottom transform rotate-12 shadow-sm border-r border-gray-600"></div>
      <div className="absolute top-4 left-16 w-3 h-20 bg-gray-700 origin-top transform -rotate-45 shadow-sm border-l border-gray-600"></div>
      {/* Head */}
      <div className="absolute top-2 left-20 w-16 h-12 bg-gray-800 rounded-t-full transform rotate-45 shadow-2xl overflow-hidden">
        <div className="absolute bottom-0 w-full h-2 bg-yellow-100 opacity-90 shadow-[0_0_20px_#fef08a]"></div>
      </div>
      {/* Light Cone */}
      <div className="absolute top-12 left-[100px] w-64 h-96 bg-gradient-to-b from-yellow-200/20 to-transparent transform rotate-45 origin-top-left pointer-events-none rounded-b-full mix-blend-overlay"></div>
    </div>
  </div>
);

export const StickyNotes = () => (
  <div className="absolute right-[30%] top-[45%] w-16 h-16 transform rotate-12">
    <div className="relative w-full h-full shadow-md">
      <div className="absolute inset-0 bg-yellow-200 border border-yellow-300 transform -rotate-3 shadow-sm flex flex-col p-2">
        <div className="w-full h-[1px] bg-yellow-400/50 mb-2"></div>
        <div className="w-3/4 h-[1px] bg-yellow-400/50 mb-2"></div>
        <div className="w-5/6 h-[1px] bg-yellow-400/50"></div>
      </div>
      <div className="absolute inset-0 bg-yellow-300 border border-yellow-400 origin-bottom-right shadow-lg flex flex-col p-2">
        <div className="text-[6px] font-mono text-gray-800 leading-tight">
          - Checker le VIX<br/>
          - Taux BCE<br/>
          - Appeler le broker
        </div>
      </div>
      <div className="absolute -bottom-2 -right-2 w-16 h-6 bg-black/10 rounded-[50%] blur-sm -z-10"></div>
    </div>
  </div>
);

export const Pencil = () => (
  <div className="absolute right-[25%] top-[50%] w-32 h-2 transform -rotate-45 shadow-sm">
    <div className="flex w-full h-full">
      <div className="w-2 h-full bg-pink-300 rounded-l-sm border border-pink-400"></div>
      <div className="w-1 h-full bg-gray-400"></div>
      <div className="flex-1 h-full bg-yellow-500 border-y border-yellow-600 flex flex-col justify-between">
        <div className="w-full h-[1px] bg-yellow-400"></div>
        <div className="w-full h-[1px] bg-yellow-600"></div>
      </div>
      <div className="w-4 h-full bg-orange-200 clip-path-polygon-[0_0,100%_50%,0_100%] relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-gray-800 rounded-full"></div>
      </div>
    </div>
    <div className="absolute top-2 left-2 w-32 h-1 bg-black/20 blur-[1px] -z-10"></div>
  </div>
);

export const Plant = () => (
  <div className="absolute left-[20%] top-[30%] w-24 h-32">
    <div className="relative w-full h-full flex flex-col items-center justify-end">
      {/* Leaves */}
      <div className="absolute bottom-10 w-24 h-24">
        <div className="absolute bottom-0 left-8 w-6 h-16 bg-green-700 rounded-[50%_0_50%_0] transform -rotate-12 shadow-sm border border-green-800"></div>
        <div className="absolute bottom-0 right-8 w-6 h-12 bg-green-600 rounded-[0_50%_0_50%] transform rotate-12 shadow-sm border border-green-700"></div>
        <div className="absolute bottom-0 left-10 w-5 h-20 bg-green-500 rounded-[50%_0_50%_0] shadow-sm z-10 border border-green-600"></div>
      </div>
      {/* Pot */}
      <div className="w-16 h-12 bg-orange-700 rounded-b-lg border-t-4 border-orange-800 shadow-xl relative z-20 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-r from-transparent to-black/20"></div>
      </div>
      <div className="absolute -bottom-2 w-20 h-4 bg-black/30 rounded-[50%] blur-sm -z-10"></div>
    </div>
  </div>
);

export const Clock = () => (
  <div className="absolute left-[45%] top-[10%] w-24 h-24 bg-white rounded-full border-8 border-gray-800 shadow-2xl flex items-center justify-center">
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Clock Face Numbers/Ticks */}
      <div className="absolute top-1 text-[8px] font-bold">12</div>
      <div className="absolute bottom-1 text-[8px] font-bold">6</div>
      <div className="absolute left-1 text-[8px] font-bold">9</div>
      <div className="absolute right-1 text-[8px] font-bold">3</div>
      
      {/* Hands */}
      <div className="absolute w-1 h-6 bg-black origin-bottom rounded-t-sm transform translate-y-[-50%] rotate-[180deg]"></div> {/* Hour (9ish) */}
      <div className="absolute w-[2px] h-8 bg-gray-800 origin-bottom rounded-t-sm transform translate-y-[-50%] rotate-[90deg]"></div> {/* Minute (15) */}
      <div className="absolute w-[1px] h-9 bg-red-500 origin-bottom transform translate-y-[-50%] rotate-[45deg]"></div> {/* Second */}
      
      {/* Center Dot */}
      <div className="w-2 h-2 bg-gray-900 rounded-full z-10"></div>
    </div>
  </div>
);

export const Calculator = () => (
  <div className="absolute left-[35%] bottom-[15%] w-20 h-32 bg-gray-200 rounded-lg shadow-xl border-b-4 border-r-2 border-gray-400 p-2 transform rotate-12">
    <div className="w-full h-8 bg-gray-400 rounded-sm mb-2 p-1 flex justify-end items-center border border-gray-500 shadow-inner">
      <span className="font-mono text-xs text-gray-900">0.00</span>
    </div>
    <div className="grid grid-cols-3 gap-1">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className={`h-4 rounded-sm shadow-sm border-b-2 border-gray-500 ${i === 11 ? 'bg-orange-500 border-orange-700' : 'bg-gray-300'}`}></div>
      ))}
    </div>
    <div className="absolute -bottom-2 -right-2 w-24 h-6 bg-black/20 rounded-[50%] blur-sm -z-10"></div>
  </div>
);

export default function DeskDecor() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <DeskLamp />
      <Clock />
      <Plant />
      <CoffeeCup />
      <StickyNotes />
      <Pencil />
      <Calculator />
    </div>
  );
}
