import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  CloudLightning, 
  Wind, 
  Thermometer, 
  Droplets, 
  Sun, 
  Brain 
} from 'lucide-react';

const features = [
  {
    icon: CloudLightning,
    title: 'Weather Intelligence',
    description: 'Real-time atmospheric monitoring with predictive storm tracking and precipitation forecasting.',
    gradient: 'from-primary to-accent',
  },
  {
    icon: Wind,
    title: 'Air Quality Index',
    description: 'Continuous particulate matter analysis. Know when to breathe freely, when to shelter.',
    gradient: 'from-accent to-primary',
  },
  {
    icon: Thermometer,
    title: 'Heatwave Detection',
    description: 'Thermal threshold monitoring with exposure risk calculations and safety advisories.',
    gradient: 'from-primary to-accent',
  },
  {
    icon: Droplets,
    title: 'Flood Risk Signals',
    description: 'Hydrological analysis with watershed monitoring and evacuation timing recommendations.',
    gradient: 'from-accent to-primary',
  },
  {
    icon: Sun,
    title: 'UV Exposure Metrics',
    description: 'Solar radiation tracking with skin type calibration and safe exposure windows.',
    gradient: 'from-primary to-accent',
  },
  {
    icon: Brain,
    title: 'AI Intelligence Brief',
    description: 'Daily synthesized reports translating complex data into actionable personal guidance.',
    gradient: 'from-accent to-primary',
  },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative rounded-2xl p-8 h-full bg-[hsl(0_0%_5%)] border border-[hsl(0_0%_100%/0.08)] transition-all duration-500 hover:border-[hsl(var(--primary)/0.3)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.1)]">
        {/* Icon */}
        <div className={`relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} p-0.5 mb-6`}>
          <div className="w-full h-full rounded-xl bg-[hsl(0_0%_2%)] flex items-center justify-center">
            <Icon className="w-6 h-6 text-foreground" />
          </div>
        </div>

        {/* Content */}
        <h3 className="relative z-10 text-display text-xl mb-3 text-foreground">{feature.title}</h3>
        <p className="relative z-10 text-muted-foreground text-sm leading-relaxed">
          {feature.description}
        </p>

        {/* Hover glow - positioned behind */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
    </motion.div>
  );
};

export const FeaturesSection = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="platform" className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl translate-x-1/2" />

      <div className="container mx-auto px-6 md:px-12">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="text-meta gradient-text mb-4 block">Intelligence Modules</span>
          <h2 className="text-display text-4xl md:text-5xl lg:text-6xl mb-6">
            Six Dimensions of<br />
            <span className="gradient-text">Environmental Awareness</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive monitoring systems working in concert to protect what matters most—your decisions, your health, your time.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
