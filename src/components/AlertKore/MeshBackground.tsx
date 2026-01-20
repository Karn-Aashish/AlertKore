import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface Point {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
}

export const MeshBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Point[]>([]);
  const animationRef = useRef<number>();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 50, stiffness: 100 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 100 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    // Initialize points
    const gridSize = 80;
    const cols = Math.ceil(dimensions.width / gridSize) + 2;
    const rows = Math.ceil(dimensions.height / gridSize) + 2;

    pointsRef.current = [];
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        pointsRef.current.push({
          x: i * gridSize - gridSize,
          y: j * gridSize - gridSize,
          originX: i * gridSize - gridSize,
          originY: j * gridSize - gridSize,
          vx: 0,
          vy: 0,
        });
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const mx = springX.get();
      const my = springY.get();
      const mouseRadius = 200;

      // Update points
      pointsRef.current.forEach(point => {
        const dx = mx - point.x;
        const dy = my - point.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouseRadius) {
          const force = (1 - dist / mouseRadius) * 30;
          point.vx -= (dx / dist) * force * 0.02;
          point.vy -= (dy / dist) * force * 0.02;
        }

        // Spring back to origin
        point.vx += (point.originX - point.x) * 0.03;
        point.vy += (point.originY - point.y) * 0.03;

        // Damping
        point.vx *= 0.92;
        point.vy *= 0.92;

        point.x += point.vx;
        point.y += point.vy;
      });

      // Draw connections
      ctx.strokeStyle = 'rgba(112, 0, 255, 0.08)';
      ctx.lineWidth = 1;

      pointsRef.current.forEach((point, i) => {
        pointsRef.current.forEach((other, j) => {
          if (i >= j) return;
          const dist = Math.sqrt(
            Math.pow(point.x - other.x, 2) + Math.pow(point.y - other.y, 2)
          );
          if (dist < 120) {
            const opacity = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = `rgba(112, 0, 255, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });
      });

      // Draw points
      pointsRef.current.forEach(point => {
        const dist = Math.sqrt(
          Math.pow(mx - point.x, 2) + Math.pow(my - point.y, 2)
        );
        const size = dist < mouseRadius ? 3 : 1.5;
        const opacity = dist < mouseRadius ? 0.6 : 0.2;

        ctx.fillStyle = `rgba(0, 255, 255, ${opacity})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [dimensions, springX, springY]);

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    />
  );
};
