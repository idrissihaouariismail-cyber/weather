
export interface WeatherData {
  location: {
    city: string;
    country: string;
  };
  current: {
    temperature: number;
    condition: string;
    high: number;
    low: number;
    windSpeed: number;
    humidity: number;
    uvIndex: number;
    pressure: number;
  };
  airQuality: {
    aqi: number;
    level: string;
    pm25: number;
    pm10: number;
    no2: number;
    o3: number;
    recommendation: string;
  };
  hourly: {
    time: string;
    temperature: number;
    condition: string;
  }[];
  daily: {
    day: string;
    condition: string;
    high: number;
    low: number;
  }[];
}

export type ForecastType = 'hourly' | 'daily';
