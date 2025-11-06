
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWeather } from '../context/WeatherContext';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Wind, Droplets, Sun, Gauge } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { weatherData, loading, error } = useWeather();
  const navigate = useNavigate();

  if (loading) {
    return <div className="h-screen flex items-center justify-center"><LoadingSpinner /></div>;
  }

  if (error || !weatherData) {
    return <div className="p-4 text-center text-red-400">{error || 'No weather data available.'}</div>;
  }

  const { location, current, airQuality } = weatherData;

  const getAqiColor = (aqi: number) => {
    if (aqi <= 50) return 'bg-green-500';
    if (aqi <= 100) return 'bg-primary-yellow';
    if (aqi <= 150) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="p-4 space-y-6">
      <Header 
        location={`${location.city}, ${location.country}`}
        actionIcon={<button onClick={() => navigate('/settings')}>...</button>}
      />

      <main className="flex flex-col items-center text-center space-y-2" onClick={() => navigate('/forecast')}>
        <p className="text-9xl font-bold tracking-tighter">{current.temperature}°</p>
        <p className="text-2xl text-text-secondary">{current.condition}</p>
        <p className="text-lg text-text-secondary">H: {current.high}° L: {current.low}°</p>
      </main>

      <section 
        className={`rounded-xl p-4 text-center cursor-pointer ${getAqiColor(airQuality.aqi)}`}
        onClick={() => navigate('/air-quality')}
      >
        <p className="font-semibold">Air Quality Index</p>
        <p>{airQuality.aqi} - {airQuality.level}</p>
      </section>

      <section className="grid grid-cols-2 gap-4">
        <InfoCard icon={Wind} label="Wind Speed" value={String(current.windSpeed)} unit="km/h" />
        <InfoCard icon={Droplets} label="Humidity" value={String(current.humidity)} unit="%" />
        <InfoCard icon={Sun} label="UV Index" value={String(current.uvIndex)} unit="" />
        <InfoCard icon={Gauge} label="Pressure" value={String(current.pressure)} unit="hPa" />
      </section>
      
      <footer className="text-center text-text-secondary text-sm p-4 bg-dark-card rounded-lg">
        Banner Ad
      </footer>
    </div>
  );
};

export default Dashboard;
