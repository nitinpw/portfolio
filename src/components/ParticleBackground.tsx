import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles.current = [];
      const particleCount = Math.min(100, Math.floor((canvas.width * canvas.height) / 15000));
      
      for (let i = 0; i < particleCount; i++) {
        particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.3,
        });
      }
    };

    const updateParticles = () => {
      particles.current.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Mouse interaction
        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const force = (100 - distance) / 100;
          particle.vx += (dx / distance) * force * 0.01;
          particle.vy += (dy / distance) * force * 0.01;
        }

        // Friction and boundaries
        particle.vx *= 0.99;
        particle.vy *= 0.99;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y));
      });
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const time = Date.now() * 0.002;
      
      // Draw particles with blinking effect
      particles.current.forEach((particle, index) => {
        ctx.save();
        
        // Create blinking effect with different phases for each particle
        const blinkPhase = (time + index * 0.5) % (Math.PI * 2);
        const blinkOpacity = (Math.sin(blinkPhase) + 1) * 0.3 + 0.2;
        const pulseScale = (Math.sin(time * 2 + index) + 1) * 0.3 + 0.7;
        
        ctx.globalAlpha = particle.opacity * blinkOpacity;
        
        // Add glow effect
        ctx.shadowBlur = 10 + Math.sin(time + index) * 5;
        ctx.shadowColor = 'hsl(217, 91%, 60%)';
        
        ctx.fillStyle = `hsl(217, 91%, ${60 + Math.sin(time * 3 + index) * 20}%)`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * pulseScale, 0, Math.PI * 2);
        ctx.fill();
        
        // Add inner glow
        ctx.shadowBlur = 20;
        ctx.shadowColor = 'hsl(142, 76%, 36%)';
        ctx.fillStyle = `hsl(142, 76%, 36%, ${blinkOpacity * 0.5})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * pulseScale * 0.5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
      });

      // Draw connections with blinking effect
      particles.current.forEach((particle, i) => {
        particles.current.slice(i + 1).forEach((otherParticle, j) => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.save();
            
            // Blinking connection lines
            const connectionBlink = (time + i * 0.2 + j * 0.3) % (Math.PI * 2);
            const lineOpacity = (Math.sin(connectionBlink) + 1) * 0.15 + 0.05;
            
            ctx.globalAlpha = (1 - distance / 120) * lineOpacity;
            ctx.strokeStyle = `hsl(217, 91%, 60%)`;
            ctx.lineWidth = 1 + Math.sin(time + i + j) * 0.5;
            ctx.shadowBlur = 5;
            ctx.shadowColor = 'hsl(217, 91%, 60%)';
            
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
            ctx.restore();
          }
        });
      });
    };

    const animate = () => {
      updateParticles();
      drawParticles();
      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleResize = () => {
      resizeCanvas();
      createParticles();
    };

    // Initialize
    resizeCanvas();
    createParticles();
    animate();

    // Event listeners
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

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

export default ParticleBackground;