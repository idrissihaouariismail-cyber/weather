
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Forecast from './pages/Forecast';
import Radar from './pages/Radar';
import AirQuality from './pages/AirQuality';
import Settings from './pages/Settings';
import { WeatherProvider } from './context/WeatherContext';

const App: React.FC = () => {
  return (
    <WeatherProvider>
      <div className="bg-dark-bg min-h-screen font-sans flex justify-center items-start">
        <div className="w-full max-w-sm h-screen overflow-y-auto bg-dark-bg text-text-primary">
          <HashRouter>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/forecast" element={<Forecast />} />
              <Route path="/radar" element={<Radar />} />
              <Route path="/air-quality" element={<AirQuality />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </HashRouter>
        </div>
      </div>
    </WeatherProvider>
  );
};

export default App;
