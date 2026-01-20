import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/AlertKore/Navigation';
import { Footer } from '@/components/AlertKore/Footer';
import { MeshBackground } from '@/components/AlertKore/MeshBackground';
import { CustomCursor } from '@/components/AlertKore/CustomCursor';
import { 
  Building2, 
  Users, 
  BarChart3, 
  FileText,
  HeadphonesIcon,
  Shield,
  Clock,
  Zap,
  Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const enterpriseFeatures = [
  {
    icon: Building2,
    title: 'Dedicated Infrastructure',
    description: 'Isolated cloud instances with guaranteed uptime SLAs.',
  },
  {
    icon: Users,
    title: 'Unlimited Users',
    description: 'Scale your team without per-seat licensing fees.',
  },
  {
    icon: BarChart3,
    title: 'Custom Dashboards',
    description: 'Tailored views for different roles and departments.',
  },
  {
    icon: FileText,
    title: 'Compliance Reports',
    description: 'Automated environmental compliance documentation.',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Dedicated success manager and priority support queue.',
  },
  {
    icon: Shield,
    title: 'SSO & SAML',
    description: 'Enterprise identity provider integration.',
  },
];

const plans = [
  {
    name: 'Professional',
    price: '$299',
    period: '/month',
    description: 'For growing teams and small businesses',
    features: [
      'Up to 25 team members',
      '100 API calls/minute',
      'Email & chat support',
      'Standard dashboards',
      'Weekly reports',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations with custom needs',
    features: [
      'Unlimited team members',
      'Unlimited API calls',
      '24/7 dedicated support',
      'Custom dashboards',
      'Real-time reporting',
      'SSO/SAML integration',
      'Dedicated infrastructure',
      'Custom SLAs',
    ],
    highlighted: true,
  },
  {
    name: 'Government',
    price: 'Contact',
    period: '',
    description: 'For public sector and municipalities',
    features: [
      'FedRAMP compliance',
      'On-premise deployment',
      'Custom data retention',
      'Audit logging',
      'Priority incident response',
    ],
  },
];

const Enterprise = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Enterprise | AlertKore™</title>
        <meta 
          name="description" 
          content="Enterprise environmental intelligence solutions. Custom infrastructure, unlimited users, and dedicated support for large organizations." 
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
            <span className="text-meta gradient-text mb-4 block">Enterprise Solutions</span>
            <h1 className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
              Environmental Intelligence<br />
              <span className="gradient-text">At Scale</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
              Purpose-built for enterprises, governments, and organizations 
              that require robust environmental awareness infrastructure.
            </p>
          </motion.div>

          {/* Enterprise Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {enterpriseFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass rounded-2xl p-8"
                >
                  <Icon className="w-8 h-8 text-accent mb-4" />
                  <h3 className="text-display text-xl mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Pricing */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-20"
          >
            <h2 className="text-display text-3xl md:text-4xl text-center mb-12">
              Choose Your <span className="gradient-text">Plan</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className={`glass rounded-2xl p-8 ${
                    plan.highlighted ? 'border-primary/50 bg-primary/5' : ''
                  }`}
                >
                  {plan.highlighted && (
                    <span className="text-meta gradient-text mb-4 block">Most Popular</span>
                  )}
                  <h3 className="text-display text-2xl mb-2 text-foreground">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-display text-4xl gradient-text">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button
                    onClick={() => navigate('/onboarding')}
                    className={`w-full py-3 rounded-full font-display text-sm uppercase tracking-wider transition-colors ${
                      plan.highlighted
                        ? 'bg-gradient-primary text-primary-foreground'
                        : 'glass hover:bg-secondary'
                    }`}
                  >
                    {plan.price === 'Custom' || plan.price === 'Contact' ? 'Contact Sales' : 'Get Started'}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass rounded-3xl p-8 md:p-12"
          >
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { icon: Building2, value: '500+', label: 'Enterprise Clients' },
                { icon: Users, value: '2M+', label: 'Active Users' },
                { icon: Clock, value: '99.99%', label: 'Uptime SLA' },
                { icon: Zap, value: '<50ms', label: 'Avg. Latency' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label}>
                    <Icon className="w-8 h-8 mx-auto mb-4 text-accent" />
                    <div className="text-display text-3xl md:text-4xl gradient-text mb-2">
                      {stat.value}
                    </div>
                    <div className="text-meta">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Enterprise;
