
import React from 'react';
import { Sun, Cloud, CloudSun, CloudRain, CloudLightning, CloudSnow, Wind, Droplets } from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  className?: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = 'w-8 h-8' }) => {
  const lowerCaseCondition = condition.toLowerCase();

  if (lowerCaseCondition.includes('clear') || lowerCaseCondition.includes('sun')) {
    return <Sun className={className} />;
  }
  if (lowerCaseCondition.includes('partly cloudy')) {
    return <CloudSun className={className} />;
  }
  if (lowerCaseCondition.includes('cloud')) {
    return <Cloud className={className} />;
  }
  if (lowerCaseCondition.includes('rain') || lowerCaseCondition.includes('shower')) {
    return <CloudRain className={className} />;
  }
  if (lowerCaseCondition.includes('thunderstorm')) {
    return <CloudLightning className={className} />;
  }
  if (lowerCaseCondition.includes('snow')) {
    return <CloudSnow className={className} />;
  }
  if (lowerCaseCondition.includes('wind')) {
    return <Wind className={className} />;
  }
  if (lowerCaseCondition.includes('humid')) {
    return <Droplets className={className} />;
  }

  return <Cloud className={className} />; // Default icon
};

export default WeatherIcon;
