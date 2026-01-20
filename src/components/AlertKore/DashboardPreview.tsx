import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { 
  Cloud, 
  Droplets, 
  Wind, 
  Thermometer, 
  AlertTriangle,
  TrendingUp,
  MapPin,
  Bell
} from 'lucide-react';

const mockData = {
  location: 'San Francisco, CA',
  temperature: 68,
  humidity: 72,
  windSpeed: 12,
  aqi: 42,
  uvIndex: 6,
  alerts: [
    { type: 'info', message: 'Clear conditions expected through evening' },
    { type: 'warning', message: 'UV levels elevated 11:00 AM - 3:00 PM' },
  ],
};

const AIBriefText = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Good afternoon. Current atmospheric conditions are favorable with moderate humidity. Air quality remains excellent. Consider limiting direct sun exposure during peak UV hours. No significant weather events anticipated for the next 48 hours. Stay informed.";
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <p ref={ref} className="text-sm text-muted-foreground leading-relaxed">
      {displayText}
      {displayText.length < fullText.length && (
        <span className="inline-block w-2 h-4 bg-primary animate-pulse ml-0.5" />
      )}
    </p>
  );
};

export const DashboardPreview = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="intelligence" className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="text-meta gradient-text mb-4 block">Command Center</span>
          <h2 className="text-display text-4xl md:text-5xl lg:text-6xl mb-6">
            Your Personal<br />
            <span className="gradient-text">Intelligence Console</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A private control room for environmental risk. Calm. Precise. Always watching.
          </p>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-6xl mx-auto"
        >
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-transparent to-accent/20 rounded-3xl blur-3xl opacity-50" />
          
          {/* Dashboard container */}
          <div className="relative glass rounded-2xl border border-border overflow-hidden">
            {/* Header bar */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                  <div className="w-3 h-3 rounded-full bg-accent/50" />
                  <div className="w-3 h-3 rounded-full bg-primary/50" />
                </div>
                <span className="text-meta">AlertKore Dashboard v2.4.1</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-meta">
                  <MapPin className="w-3 h-3" />
                  {mockData.location}
                </div>
                <div className="relative">
                  <Bell className="w-4 h-4 text-muted-foreground" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-accent" />
                </div>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="p-6 grid md:grid-cols-3 gap-6">
              {/* Left column - Stats */}
              <div className="space-y-4">
                {/* Temperature */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 }}
                  className="glass-hover rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-meta">Temperature</span>
                    <Thermometer className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-display text-3xl gradient-text">
                    {mockData.temperature}°F
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs text-accent">
                    <TrendingUp className="w-3 h-3" />
                    <span>+2° from yesterday</span>
                  </div>
                </motion.div>

                {/* Humidity */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 }}
                  className="glass-hover rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-meta">Humidity</span>
                    <Droplets className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-display text-3xl">{mockData.humidity}%</div>
                  <div className="mt-2 h-1 bg-border rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-primary rounded-full"
                      style={{ width: `${mockData.humidity}%` }}
                    />
                  </div>
                </motion.div>

                {/* Wind */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="glass-hover rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-meta">Wind Speed</span>
                    <Wind className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-display text-3xl">{mockData.windSpeed} mph</div>
                  <span className="text-xs text-muted-foreground">Direction: NW</span>
                </motion.div>
              </div>

              {/* Center column - AQI & UV */}
              <div className="space-y-4">
                {/* AQI Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 }}
                  className="glass-hover rounded-xl p-6 text-center"
                >
                  <span className="text-meta">Air Quality Index</span>
                  <div className="my-4 relative w-32 h-32 mx-auto">
                    <svg className="w-full h-full -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="hsl(var(--border))"
                        strokeWidth="8"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        strokeDasharray={`${(mockData.aqi / 100) * 352} 352`}
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="hsl(var(--accent))" />
                          <stop offset="100%" stopColor="hsl(var(--primary))" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-display text-4xl gradient-text">{mockData.aqi}</span>
                      <span className="text-xs text-accent">GOOD</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Safe for outdoor activities</p>
                </motion.div>

                {/* Weather */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="glass-hover rounded-xl p-4 flex items-center gap-4"
                >
                  <Cloud className="w-12 h-12 text-accent" />
                  <div>
                    <span className="text-meta block">Current Conditions</span>
                    <span className="text-display text-lg">Partly Cloudy</span>
                  </div>
                </motion.div>
              </div>

              {/* Right column - AI Brief & Alerts */}
              <div className="space-y-4">
                {/* AI Brief */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="glass-hover rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-meta">AI Intelligence Brief</span>
                  </div>
                  <AIBriefText />
                </motion.div>

                {/* Alerts */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 }}
                  className="space-y-3"
                >
                  {mockData.alerts.map((alert, i) => (
                    <div 
                      key={i}
                      className={`glass-hover rounded-xl p-4 flex items-start gap-3 ${
                        alert.type === 'warning' ? 'border-l-2 border-accent' : ''
                      }`}
                    >
                      <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                        alert.type === 'warning' ? 'text-accent' : 'text-muted-foreground'
                      }`} />
                      <p className="text-sm text-muted-foreground">{alert.message}</p>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
