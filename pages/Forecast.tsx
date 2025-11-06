
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWeather } from '../context/WeatherContext';
import type { ForecastType } from '../types';
import Header from '../components/Header';
import WeatherIcon from '../components/WeatherIcon';
import LoadingSpinner from '../components/LoadingSpinner';
import { Settings } from 'lucide-react';

const Forecast: React.FC = () => {
  const { weatherData, loading, error } = useWeather();
  const [forecastType, setForecastType] = useState<ForecastType>('hourly');
  const navigate = useNavigate();

  if (loading) {
    return <div className="h-screen flex items-center justify-center"><LoadingSpinner /></div>;
  }

  if (error || !weatherData) {
    return <div className="p-4 text-center text-red-400">{error || 'No forecast data available.'}</div>;
  }

  const { location, current, hourly, daily } = weatherData;

  return (
    <div className="p-4 space-y-6">
      <Header 
        location={`${location.city}, ${location.country}`}
        actionIcon={<button onClick={() => navigate('/settings')}><Settings /></button>}
        showBackButton={true}
      />

      <main className="text-center space-y-2">
        <p className="text-8xl font-bold">{current.temperature}°</p>
        <p className="text-xl text-text-secondary">{current.condition}</p>
        <p className="text-lg text-text-secondary">H: {current.high}° L: {current.low}°</p>
      </main>

      <div className="bg-dark-card p-1 rounded-full flex">
        <button 
          onClick={() => setForecastType('hourly')}
          className={`w-1/2 py-2 rounded-full text-center font-semibold ${forecastType === 'hourly' ? 'bg-primary-blue' : 'bg-transparent'}`}
        >
          Hourly
        </button>
        <button 
          onClick={() => setForecastType('daily')}
          className={`w-1/2 py-2 rounded-full text-center font-semibold ${forecastType === 'daily' ? 'bg-primary-blue' : 'bg-transparent'}`}
        >
          Daily
        </button>
      </div>

      {forecastType === 'hourly' && (
        <section className="flex space-x-4 overflow-x-auto p-2">
          {hourly.map((hour, index) => (
            <div key={index} className="flex-shrink-0 bg-dark-card rounded-xl p-4 w-24 text-center">
              <p className="font-semibold">{hour.time}</p>
              <div className="my-2 flex justify-center">
                <WeatherIcon condition={hour.condition} className="w-10 h-10" />
              </div>
              <p className="text-xl font-bold">{hour.temperature}°</p>
            </div>
          ))}
        </section>
      )}

      {forecastType === 'daily' && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold mb-2">Next 7 Days</h2>
          {daily.map((day, index) => (
            <div key={index} className="flex justify-between items-center p-3 bg-dark-card rounded-lg">
              <p className="font-medium w-1/3">{day.day}</p>
              <div className="flex items-center space-x-2 w-1/3 justify-center">
                <WeatherIcon condition={day.condition} className="w-6 h-6" />
                <span>{day.condition}</span>
              </div>
              <p className="font-medium w-1/3 text-right">{day.high}° / {day.low}°</p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default Forecast;
