
import React from 'react';
import { useWeather } from '../context/WeatherContext';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import { ShieldCheck, Wind, Cloud, Sun } from 'lucide-react';

const AirQuality: React.FC = () => {
  const { weatherData, loading, error } = useWeather();

  if (loading) {
    return <div className="h-screen flex items-center justify-center"><LoadingSpinner /></div>;
  }

  if (error || !weatherData) {
    return <div className="p-4 text-center text-red-400">{error || 'No air quality data available.'}</div>;
  }

  const { location, airQuality } = weatherData;

  const getAqiColorClasses = (aqi: number) => {
    if (aqi <= 50) return { bg: 'bg-green-500/20', border: 'border-green-500', text: 'text-green-400' };
    if (aqi <= 100) return { bg: 'bg-yellow-500/20', border: 'border-yellow-500', text: 'text-yellow-400' };
    if (aqi <= 150) return { bg: 'bg-orange-500/20', border: 'border-orange-500', text: 'text-orange-400' };
    return { bg: 'bg-red-500/20', border: 'border-red-500', text: 'text-red-400' };
  };

  const aqiColors = getAqiColorClasses(airQuality.aqi);

  const PollutantCard: React.FC<{ icon: React.ReactNode; name: string; value: number; unit: string }> = ({ icon, name, value, unit }) => (
    <div className="bg-dark-card/50 backdrop-blur-sm rounded-xl p-4">
        <div className="flex items-center text-text-secondary mb-2">
            {icon}
            <span className="ml-2 text-sm">{name}</span>
        </div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm text-text-secondary">{unit}</p>
    </div>
  );

  return (
    <div className={`min-h-screen ${aqiColors.bg}`}>
      <div className="p-4 space-y-6">
        <Header 
          title={`${location.city}, ${location.country}`}
          showBackButton={true}
        />

        <main className="text-center flex flex-col items-center space-y-4">
          <div className={`w-48 h-48 rounded-full border-4 ${aqiColors.border} flex flex-col items-center justify-center`}>
            <p className="text-6xl font-bold">{airQuality.aqi}</p>
            <p className="text-lg text-text-secondary">AQI</p>
          </div>
          <p className={`text-3xl font-semibold ${aqiColors.text}`}>{airQuality.level}</p>
        </main>

        <section className="grid grid-cols-2 gap-4">
          <PollutantCard icon={<Wind className="w-4 h-4"/>} name="PM2.5" value={airQuality.pm25} unit="μg/m³" />
          <PollutantCard icon={<Wind className="w-4 h-4"/>} name="PM10" value={airQuality.pm10} unit="μg/m³" />
          <PollutantCard icon={<Cloud className="w-4 h-4"/>} name="NO₂" value={airQuality.no2} unit="ppb" />
          <PollutantCard icon={<Sun className="w-4 h-4"/>} name="O₃" value={airQuality.o3} unit="ppb" />
        </section>

        <section className="bg-dark-card/50 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center mb-2">
                <ShieldCheck className={`w-5 h-5 mr-2 ${aqiColors.text}`} />
                <h3 className="font-semibold">Health Recommendations</h3>
            </div>
            <p className="text-text-secondary text-sm">
                {airQuality.recommendation}
            </p>
        </section>
        
        <footer className="text-center text-text-secondary text-xs pt-4">
          Updated 2 minutes ago
        </footer>
      </div>
    </div>
  );
};

export default AirQuality;
