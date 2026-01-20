import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun,
  Cloud,
  CloudRain,
  AlertTriangle,
  RefreshCw,
  MapPin,
  Eye,
  Gauge
} from 'lucide-react';
import { useWeather } from '@/hooks/useWeather';

const getWeatherIcon = (icon: string) => {
  if (icon.includes('01')) return Sun;
  if (icon.includes('02') || icon.includes('03') || icon.includes('04')) return Cloud;
  if (icon.includes('09') || icon.includes('10')) return CloudRain;
  return Cloud;
};

const getAqiColor = (aqi: number) => {
  if (aqi <= 50) return 'text-green-400';
  if (aqi <= 100) return 'text-yellow-400';
  if (aqi <= 150) return 'text-orange-400';
  return 'text-red-400';
};

const getAqiGradient = (aqi: number) => {
  const percentage = Math.min(aqi / 200, 1);
  return `conic-gradient(from 180deg, hsl(var(--accent)) ${percentage * 100}%, transparent ${percentage * 100}%)`;
};

export const LiveWeatherWidget = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { weather, alerts, loading, refresh } = useWeather();
  const [displayedText, setDisplayedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);

  // AI Brief typing animation
  const aiBrief = weather 
    ? `Current conditions show ${weather.description.toLowerCase()} with temperatures at ${weather.temperature}°C. 
       Air quality is ${weather.aqiLabel.toLowerCase()} with an AQI of ${weather.aqi}. 
       UV index is ${weather.uvIndex > 6 ? 'high' : weather.uvIndex > 3 ? 'moderate' : 'low'} at ${weather.uvIndex}. 
       Wind conditions are ${weather.windSpeed > 15 ? 'breezy' : 'calm'} at ${weather.windSpeed} km/h. 
       ${alerts.length > 0 ? `${alerts.length} active advisory${alerts.length > 1 ? 's' : ''} in your area.` : 'No active advisories.'}`
    : 'Initializing environmental intelligence systems...';

  useEffect(() => {
    if (isInView && textIndex < aiBrief.length) {
      const timer = setTimeout(() => {
        setDisplayedText(aiBrief.slice(0, textIndex + 1));
        setTextIndex(textIndex + 1);
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [isInView, textIndex, aiBrief]);

  useEffect(() => {
    setTextIndex(0);
    setDisplayedText('');
  }, [weather]);

  if (loading && !weather) {
    return (
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex items-center justify-center h-64">
            <RefreshCw className="w-8 h-8 animate-spin text-primary" />
          </div>
        </div>
      </section>
    );
  }

  const WeatherIcon = weather ? getWeatherIcon(weather.icon) : Cloud;

  return (
    <section id="intelligence" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-meta gradient-text">Live Environmental Data</span>
          </div>
          <h2 className="text-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 px-4">
            Real-Time<br />
            <span className="gradient-text">Intelligence Dashboard</span>
          </h2>
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {/* Left Column - Primary Metrics */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {/* Temperature Card */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-meta">Temperature</span>
                <Thermometer className="w-5 h-5 text-accent" />
              </div>
              <div className="text-display text-4xl md:text-5xl gradient-text">
                {weather?.temperature}°
              </div>
              <div className="text-muted-foreground text-sm mt-2">
                Feels like {weather?.feelsLike}°C
              </div>
            </div>

            {/* Humidity Card */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-meta">Humidity</span>
                <Droplets className="w-5 h-5 text-accent" />
              </div>
              <div className="text-display text-3xl md:text-4xl text-foreground">
                {weather?.humidity}%
              </div>
              <div className="w-full h-2 bg-muted rounded-full mt-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${weather?.humidity}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-primary rounded-full"
                />
              </div>
            </div>

            {/* Wind Card */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-meta">Wind Speed</span>
                <Wind className="w-5 h-5 text-accent" />
              </div>
              <div className="text-display text-3xl md:text-4xl text-foreground">
                {weather?.windSpeed} <span className="text-lg">km/h</span>
              </div>
            </div>
          </motion.div>

          {/* Center Column - AQI and Conditions */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {/* AQI Ring */}
            <div className="glass rounded-2xl p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="text-meta">{weather?.location}</span>
              </div>
              
              <div className="relative w-40 h-40 mx-auto mb-4">
                {/* AQI Ring Background */}
                <div className="absolute inset-0 rounded-full border-8 border-muted" />
                {/* AQI Ring Progress */}
                <div 
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: getAqiGradient(weather?.aqi || 0),
                    mask: 'radial-gradient(transparent 60%, black 61%)',
                    WebkitMask: 'radial-gradient(transparent 60%, black 61%)',
                  }}
                />
                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-display text-3xl ${getAqiColor(weather?.aqi || 0)}`}>
                    {weather?.aqi}
                  </span>
                  <span className="text-meta text-xs">AQI</span>
                </div>
              </div>
              
              <div className={`text-lg font-display ${getAqiColor(weather?.aqi || 0)}`}>
                {weather?.aqiLabel}
              </div>
              <div className="text-muted-foreground text-sm mt-1">
                Air Quality Index
              </div>
            </div>

            {/* Current Conditions */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-primary p-0.5">
                  <div className="w-full h-full rounded-xl bg-void flex items-center justify-center">
                    <WeatherIcon className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <div>
                  <div className="text-display text-xl text-foreground">
                    {weather?.description}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Updated {weather?.lastUpdated.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4 text-center">
                <Sun className="w-5 h-5 text-yellow-400 mx-auto mb-2" />
                <div className="text-display text-xl text-foreground">{weather?.uvIndex}</div>
                <div className="text-meta text-xs">UV Index</div>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <Eye className="w-5 h-5 text-accent mx-auto mb-2" />
                <div className="text-display text-xl text-foreground">{weather?.visibility} km</div>
                <div className="text-meta text-xs">Visibility</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - AI Brief and Alerts */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            {/* AI Brief */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <span className="text-xs font-bold text-primary-foreground">AI</span>
                </div>
                <span className="text-meta">Environmental Brief</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed min-h-[120px]">
                {displayedText}
                <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse" />
              </p>
            </div>

            {/* Alerts */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-meta">Active Alerts</span>
                <span className="text-xs glass px-2 py-1 rounded-full">{alerts.length}</span>
              </div>
              
              <div className="space-y-3">
                {alerts.length > 0 ? (
                  alerts.map((alert) => (
                    <div 
                      key={alert.id}
                      className={`p-3 rounded-xl border ${
                        alert.severity === 'high' || alert.severity === 'extreme'
                          ? 'border-red-500/30 bg-red-500/10'
                          : alert.severity === 'medium'
                          ? 'border-yellow-500/30 bg-yellow-500/10'
                          : 'border-accent/30 bg-accent/10'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className={`w-4 h-4 ${
                          alert.severity === 'high' || alert.severity === 'extreme'
                            ? 'text-red-400'
                            : alert.severity === 'medium'
                            ? 'text-yellow-400'
                            : 'text-accent'
                        }`} />
                        <span className="text-sm font-display text-foreground">{alert.title}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{alert.description}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-muted-foreground text-sm">
                    No active alerts
                  </div>
                )}
              </div>
            </div>

            {/* Pressure */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-meta">Pressure</span>
                <Gauge className="w-5 h-5 text-accent" />
              </div>
              <div className="text-display text-2xl text-foreground">
                {weather?.pressure} <span className="text-sm">hPa</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Refresh Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={refresh}
            className="flex items-center gap-2 text-meta glass px-6 py-3 rounded-full hover:bg-secondary transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh Data
          </button>
        </div>
      </div>
    </section>
  );
};
