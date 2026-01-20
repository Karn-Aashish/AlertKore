import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Shield, Zap, Globe } from 'lucide-react';

const stats = [
  { icon: Shield, value: '99.9%', label: 'Uptime SLA' },
  { icon: Zap, value: '<100ms', label: 'Alert Latency' },
  { icon: Globe, value: '195+', label: 'Countries Covered' },
];

export const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="enterprise" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow */}
          <div className="absolute -inset-8 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 rounded-3xl blur-3xl" />
          
          {/* Card */}
          <div className="relative glass rounded-3xl p-12 md:p-16 text-center overflow-hidden">
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="h-full w-full" style={{
                backgroundImage: `
                  linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
                  linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
              }} />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <motion.span
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.2 }}
                className="text-meta gradient-text mb-6 block"
              >
                Enterprise Ready
              </motion.span>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-display text-4xl md:text-5xl lg:text-6xl mb-6"
              >
                Environmental Intelligence<br />
                <span className="gradient-text">Is Not Optional.</span>
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12"
              >
                Join the enterprises, governments, and individuals who've made environmental 
                awareness infrastructure—not an afterthought.
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="grid md:grid-cols-3 gap-8 mb-12"
              >
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="text-center">
                      <Icon className="w-6 h-6 mx-auto mb-3 text-accent" />
                      <div className="text-display text-3xl gradient-text mb-1">
                        {stat.value}
                      </div>
                      <span className="text-meta">{stat.label}</span>
                    </div>
                  );
                })}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <a
                  href="#activate"
                  className="group relative overflow-hidden px-10 py-5 rounded-full bg-gradient-primary text-primary-foreground font-display text-sm uppercase tracking-wider magnetic-btn"
                  data-magnetic
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Request Enterprise Demo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
                
                <a
                  href="#pricing"
                  className="px-10 py-5 text-meta hover:text-foreground transition-colors"
                  data-magnetic
                >
                  View Pricing →
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
