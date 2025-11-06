
import React from 'react';
import { Search, Plus, Minus, LocateFixed, Play, Cloud, Wind as WindIcon, Zap } from 'lucide-react';

const Radar: React.FC = () => {
  return (
    <div className="h-screen flex flex-col bg-dark-bg text-text-primary">
      <header className="p-4 flex-shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search for a city or airport" 
            className="w-full bg-dark-card border border-dark-accent rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-blue"
          />
        </div>
      </header>
      
      <main className="flex-grow relative p-4 flex flex-col justify-between">
        {/* Mock Map Area */}
        <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
            <p className="text-text-secondary">3D Radar Map Placeholder</p>
        </div>

        {/* Top Overlay */}
        <div className="relative z-10">
          <div className="bg-dark-card/80 backdrop-blur-sm rounded-lg p-4 border border-dark-accent">
            <h3 className="font-bold text-lg">Dust Advisory in Effect</h3>
            <p className="text-text-secondary mt-1">High concentrations of airborne dust are expected in this area.</p>
            <button className="mt-4 bg-primary-blue text-white font-semibold py-2 px-4 rounded-lg w-full">
              Dismiss
            </button>
          </div>
        </div>

        {/* Right Controls */}
        <div className="absolute top-1/2 right-4 -translate-y-1/2 z-10 flex flex-col items-center space-y-2">
            <button className="bg-dark-card p-2 rounded-full"><Plus className="w-6 h-6"/></button>
            <button className="bg-dark-card p-2 rounded-full"><Minus className="w-6 h-6"/></button>
            <button className="bg-dark-card p-2 rounded-full mt-4"><LocateFixed className="w-6 h-6"/></button>
        </div>

        {/* Bottom Controls */}
        <div className="relative z-10 space-y-4">
            <div>
              <label className="text-sm text-text-secondary">Rain Intensity</label>
              <div className="relative h-1 bg-dark-accent rounded-full mt-2">
                <div className="absolute h-1 bg-gradient-to-r from-green-400 to-red-500 rounded-full w-full"></div>
              </div>
              <div className="flex justify-between text-xs text-text-secondary mt-1">
                <span>Light</span>
                <span>Heavy</span>
              </div>
            </div>

            <div className="flex justify-around bg-dark-card p-1 rounded-full">
                <button className="flex-1 py-2 rounded-full bg-primary-blue flex items-center justify-center gap-2 font-semibold">
                    <Zap className="w-5 h-5"/> Precipitation
                </button>
                <button className="flex-1 py-2 rounded-full flex items-center justify-center gap-2 text-text-secondary font-semibold">
                    <Cloud className="w-5 h-5"/> Clouds
                </button>
                <button className="flex-1 py-2 rounded-full flex items-center justify-center gap-2 text-text-secondary font-semibold">
                    <WindIcon className="w-5 h-5"/> Wind
                </button>
            </div>
            
            <div className="flex items-center space-x-4">
              <Play className="w-6 h-6"/>
              <span className="text-sm font-semibold">4:30 PM, Today</span>
              <input type="range" min="0" max="100" defaultValue="50" className="flex-grow h-1 bg-dark-accent rounded-lg appearance-none cursor-pointer range-sm dark:bg-gray-700"/>
            </div>
        </div>
      </main>
    </div>
  );
};

export default Radar;
