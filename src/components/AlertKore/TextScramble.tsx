import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface TextScrambleProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';

export const TextScramble = ({ 
  text, 
  className = '', 
  delay = 0,
  duration = 1500 
}: TextScrambleProps) => {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    const startTime = Date.now() + delay;
    const endTime = startTime + duration;
    
    const animate = () => {
      const now = Date.now();
      
      if (now < startTime) {
        setDisplayText(text.split('').map(() => chars[Math.floor(Math.random() * chars.length)]).join(''));
        requestAnimationFrame(animate);
        return;
      }
      
      const progress = Math.min((now - startTime) / duration, 1);
      const revealedLength = Math.floor(progress * text.length);
      
      const newText = text.split('').map((char, i) => {
        if (char === ' ') return ' ';
        if (i < revealedLength) return char;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      
      setDisplayText(newText);
      
      if (now < endTime) {
        requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
        setIsComplete(true);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, text, delay, duration]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className={`inline-block ${className}`}
    >
      {displayText || text.split('').map(() => '\u00A0').join('')}
    </motion.span>
  );
};
