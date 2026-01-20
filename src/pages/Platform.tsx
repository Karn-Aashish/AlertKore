import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/AlertKore/Navigation';
import { Footer } from '@/components/AlertKore/Footer';
import { MeshBackground } from '@/components/AlertKore/MeshBackground';
import { CustomCursor } from '@/components/AlertKore/CustomCursor';
import { 
  CloudLightning, 
  Brain, 
  Shield, 
  Zap, 
  Globe, 
  Bell,
  Database,
  Lock,
  Cpu
} from 'lucide-react';

const platformFeatures = [
  {
    icon: CloudLightning,
    title: 'Multi-Source Data Fusion',
    description: 'Aggregate data from satellites, ground sensors, weather stations, and IoT devices into a unified intelligence stream.',
  },
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Machine learning models trained on decades of environmental data to predict conditions with unprecedented accuracy.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II compliant infrastructure with end-to-end encryption and role-based access controls.',
  },
  {
    icon: Zap,
    title: 'Real-Time Processing',
    description: 'Sub-100ms alert latency ensures you receive critical updates the moment conditions change.',
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description: '195+ countries with hyperlocal granularity down to 1km grid resolution.',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Contextual alerts that understand your schedule, location, and sensitivity thresholds.',
  },
  {
    icon: Database,
    title: 'Historical Archives',
    description: 'Access 50+ years of environmental data for trend analysis and climate research.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Your data belongs to you. We never sell personal information or location history.',
  },
  {
    icon: Cpu,
    title: 'API Access',
    description: 'RESTful and GraphQL APIs for seamless integration into your existing systems.',
  },
];

const Platform = () => {
  return (
    <>
      <Helmet>
        <title>Platform | AlertKore™</title>
        <meta 
          name="description" 
          content="Explore the AlertKore environmental intelligence platform. Multi-source data fusion, AI-powered analysis, and enterprise-grade security." 
        />
      </Helmet>

      <CustomCursor />
      <div className="grain-overlay" />
      <MeshBackground />
      <Navigation />

      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 md:px-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <span className="text-meta gradient-text mb-4 block">The Platform</span>
            <h1 className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
              Environmental Intelligence<br />
              <span className="gradient-text">Infrastructure</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
              A comprehensive platform designed to transform raw environmental data 
              into actionable intelligence for individuals and enterprises.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {platformFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass rounded-2xl p-8 hover:border-primary/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary p-0.5 mb-6">
                    <div className="w-full h-full rounded-xl bg-void flex items-center justify-center">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-display text-xl mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Architecture Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="glass rounded-3xl p-8 md:p-12"
          >
            <h2 className="text-display text-2xl md:text-3xl mb-8 text-center">
              System <span className="gradient-text">Architecture</span>
            </h2>
            
            <div className="grid md:grid-cols-5 gap-4 text-center">
              {/* Data Sources */}
              <div className="space-y-2">
                <div className="text-meta mb-4">Data Sources</div>
                {['Satellites', 'Ground Sensors', 'Weather Stations', 'IoT Devices'].map((source) => (
                  <div key={source} className="glass px-4 py-2 rounded-lg text-sm">
                    {source}
                  </div>
                ))}
              </div>

              {/* Arrow */}
              <div className="hidden md:flex items-center justify-center">
                <div className="w-full h-px bg-gradient-primary" />
              </div>

              {/* Processing */}
              <div className="space-y-2">
                <div className="text-meta mb-4">Processing</div>
                <div className="glass px-4 py-3 rounded-lg bg-primary/10 border-primary/30">
                  <div className="text-sm font-display text-foreground">AI Engine</div>
                  <div className="text-xs text-muted-foreground">Real-time Analysis</div>
                </div>
                <div className="glass px-4 py-3 rounded-lg">
                  <div className="text-sm font-display text-foreground">Data Fusion</div>
                  <div className="text-xs text-muted-foreground">Multi-source Integration</div>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex items-center justify-center">
                <div className="w-full h-px bg-gradient-primary" />
              </div>

              {/* Output */}
              <div className="space-y-2">
                <div className="text-meta mb-4">Delivery</div>
                {['Dashboard', 'API', 'Mobile App', 'Alerts'].map((output) => (
                  <div key={output} className="glass px-4 py-2 rounded-lg text-sm">
                    {output}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Platform;
