
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import type { WeatherData } from '../types';
import { fetchWeatherData } from '../services/weatherService';

interface WeatherContextType {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  location: { latitude: number; longitude: number } | null;
  setLocation: React.Dispatch<React.SetStateAction<{ latitude: number; longitude: number; } | null>>;
  refetchWeather: () => void;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const WeatherProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  const fetchWeather = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherData(lat, lon);
      setWeatherData(data);
    } catch (err) {
      setError('Could not fetch weather data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location) {
        fetchWeather(location.latitude, location.longitude);
    } else {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
            },
            (err) => {
                console.warn(`Geolocation error: ${err.message}. Defaulting to San Francisco.`);
                setError('Could not get your location. Showing weather for San Francisco.');
                setLocation({ latitude: 37.7749, longitude: -122.4194 }); // Default to SF
            }
        );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  const refetchWeather = () => {
    if (location) {
      fetchWeather(location.latitude, location.longitude);
    }
  };

  return (
    <WeatherContext.Provider value={{ weatherData, loading, error, location, setLocation, refetchWeather }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = (): WeatherContextType => {
  const context = useContext(WeatherContext);
  if (context === undefined) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};
