import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const systemMessages = [
  "Initializing atmospheric processors...",
  "Syncing climate data feeds...",
  "Normalizing air quality vectors...",
  "Calibrating risk assessment models...",
  "Establishing secure channels...",
  "Aligning geospatial coordinates...",
  "Loading environmental intelligence...",
  "System ready.",
];

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 35);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setCurrentMessage(prev => {
        if (prev >= systemMessages.length - 1) {
          clearInterval(messageInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 400);

    return () => clearInterval(messageInterval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setIsComplete(true);
        setTimeout(onComplete, 800);
      }, 500);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-void"
        >
          {/* Grain overlay */}
          <div className="grain-overlay" />
          
          {/* Radial glow */}
          <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
          
          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-12 px-8">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="relative h-8 w-8">
                <div className="absolute inset-0 rounded-full bg-gradient-primary animate-pulse-glow" />
                <div className="absolute inset-1 rounded-full bg-void" />
                <div className="absolute inset-2 rounded-full bg-gradient-primary" />
              </div>
              <span className="text-display text-xl tracking-widest">
                ALERT<span className="gradient-text">KORE</span>
              </span>
            </motion.div>

            {/* Progress Counter */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-display text-8xl md:text-9xl tracking-tighter"
              >
                <span className="gradient-text">
                  {progress.toString().padStart(2, '0')}
                </span>
                <span className="text-muted-foreground text-4xl md:text-5xl align-top ml-1">%</span>
              </motion.div>
              
              {/* Progress bar */}
              <div className="mt-8 h-px w-64 bg-border overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-primary"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
            </div>

            {/* System Messages */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="h-6 text-center"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentMessage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-meta"
                >
                  {systemMessages[currentMessage]}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Grid lines */}
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <div className="absolute left-1/4 top-0 bottom-0 w-px bg-foreground" />
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-foreground" />
            <div className="absolute left-3/4 top-0 bottom-0 w-px bg-foreground" />
            <div className="absolute top-1/4 left-0 right-0 h-px bg-foreground" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-foreground" />
            <div className="absolute top-3/4 left-0 right-0 h-px bg-foreground" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
