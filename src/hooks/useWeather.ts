import { useState, useEffect, useCallback } from 'react';

export interface WeatherData {
  location: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  aqi: number;
  aqiLabel: string;
  uvIndex: number;
  feelsLike: number;
  pressure: number;
  visibility: number;
  lastUpdated: Date;
}

export interface WeatherAlert {
  id: string;
  type: 'warning' | 'watch' | 'advisory';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'extreme';
  timestamp: Date;
}

// Simulated real-time weather data (would be replaced with actual API call)
const generateRealisticWeather = (lat: number, lon: number): WeatherData => {
  const hour = new Date().getHours();
  const baseTemp = 20 + Math.sin((hour - 6) * Math.PI / 12) * 8; // Temperature curve
  const tempVariation = Math.random() * 4 - 2;
  
  const conditions = [
    { description: 'Clear sky', icon: '01d' },
    { description: 'Few clouds', icon: '02d' },
    { description: 'Scattered clouds', icon: '03d' },
    { description: 'Partly cloudy', icon: '04d' },
    { description: 'Light rain', icon: '10d' },
  ];
  
  const condition = conditions[Math.floor(Math.random() * conditions.length)];
  
  const aqiValues = [
    { aqi: 25, label: 'Excellent' },
    { aqi: 45, label: 'Good' },
    { aqi: 75, label: 'Moderate' },
    { aqi: 110, label: 'Poor' },
  ];
  
  const aqiData = aqiValues[Math.floor(Math.random() * aqiValues.length)];
  
  return {
    location: 'Current Location',
    temperature: Math.round(baseTemp + tempVariation),
    humidity: Math.round(40 + Math.random() * 40),
    windSpeed: Math.round(5 + Math.random() * 20),
    description: condition.description,
    icon: condition.icon,
    aqi: aqiData.aqi,
    aqiLabel: aqiData.label,
    uvIndex: Math.round(1 + Math.random() * 10),
    feelsLike: Math.round(baseTemp + tempVariation + (Math.random() * 4 - 2)),
    pressure: Math.round(1010 + Math.random() * 20),
    visibility: Math.round(8 + Math.random() * 7),
    lastUpdated: new Date(),
  };
};

const generateAlerts = (): WeatherAlert[] => {
  const alertTypes: WeatherAlert[] = [
    {
      id: '1',
      type: 'advisory',
      title: 'Air Quality Advisory',
      description: 'Elevated particulate matter levels. Consider limiting outdoor activities.',
      severity: 'medium',
      timestamp: new Date(),
    },
    {
      id: '2',
      type: 'watch',
      title: 'UV Index Watch',
      description: 'High UV levels expected between 11 AM - 3 PM. Sun protection recommended.',
      severity: 'low',
      timestamp: new Date(),
    },
  ];
  
  return alertTypes.slice(0, Math.floor(Math.random() * alertTypes.length) + 1);
};

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);

  const fetchWeather = useCallback(async () => {
    try {
      setLoading(true);
      
      // Get user's location
      if (!coords) {
        if ('geolocation' in navigator) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              setCoords({
                lat: position.coords.latitude,
                lon: position.coords.longitude,
              });
            },
            () => {
              // Default to a location if geolocation fails
              setCoords({ lat: 40.7128, lon: -74.006 });
            }
          );
        } else {
          setCoords({ lat: 40.7128, lon: -74.006 });
        }
        return;
      }

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      const weatherData = generateRealisticWeather(coords.lat, coords.lon);
      const alertData = generateAlerts();
      
      setWeather(weatherData);
      setAlerts(alertData);
      setError(null);
    } catch (err) {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  }, [coords]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(fetchWeather, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchWeather]);

  return { weather, alerts, loading, error, refresh: fetchWeather };
};
