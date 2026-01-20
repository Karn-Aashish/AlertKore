import { motion } from 'framer-motion';
import { TextScramble } from './TextScramble';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      
      {/* Floating orbs */}
      <motion.div
        animate={{ 
          y: [-20, 20, -20],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-32 md:w-64 h-32 md:h-64 rounded-full bg-primary/10 blur-3xl"
      />
      <motion.div
        animate={{ 
          y: [20, -20, 20],
          scale: [1.1, 1, 1.1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-48 md:w-96 h-48 md:h-96 rounded-full bg-accent/10 blur-3xl"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-12 py-24 md:py-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Meta label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-6 md:mb-8"
          >
            <span className="text-meta inline-flex items-center gap-2 glass px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Environmental Intelligence Platform
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl mb-6 md:mb-8 leading-none"
          >
            <span className="inline-block text-left w-full" style={{ marginLeft: '-0.15em' }}>
              <TextScramble 
                text="THE WORLD IS" 
                delay={500}
                duration={1200}
              />
            </span>
            <br />
            <span className="gradient-text text-glow inline-block text-left w-full">
              <TextScramble 
                text="WATCHING YOU." 
                delay={1200}
                duration={1200}
              />
            </span>
            <br />
            <span className="inline-block text-left w-full">
              <TextScramble 
                text="WE WATCH IT BACK." 
                delay={1900}
                duration={1200}
              />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="text-muted-foreground text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed px-4"
          >
            Real-time climate intelligence. Personalized risk assessment. 
            AI-driven environmental guidance for those who refuse to be caught off guard.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4"
          >
            <button
              onClick={() => navigate('/onboarding')}
              className="group relative overflow-hidden w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-full bg-gradient-primary text-primary-foreground font-display text-xs md:text-sm uppercase tracking-wider magnetic-btn"
              data-magnetic
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Activate Environmental Intelligence
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
            
            <button
              onClick={() => {
                const el = document.querySelector('#coverage');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-full glass text-foreground font-display text-xs md:text-sm uppercase tracking-wider hover:bg-secondary transition-colors magnetic-btn"
              data-magnetic
            >
              View Risk Coverage
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-meta">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </motion.div>

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px md:80px md:80px'
        }} />
      </div>
    </section>
  );
};
