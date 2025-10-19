import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, Mail } from 'lucide-react';

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = [
    'Full Stack Developer',
    'Web Developer', 
    'Problem Solver',
    'React Developer',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [roles.length]);

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute inset-0"
        style={{
          background: 'var(--gradient-hero)',
        }}
      />

      {/* Netflix-style particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Netflix-style Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 100, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ 
            duration: 1.2, 
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: 0.3
          }}
          className="mb-8"
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-4 text-foreground"
            initial={{ opacity: 0, scale: 0.5, rotateY: -45 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ 
              duration: 1, 
              delay: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            Hi, I'm{' '}
            <motion.span 
              className="gradient-text"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Nitin Kumar
            </motion.span>
          </motion.h1>

          {/* Enhanced Typing Effect */}
          <motion.div 
            className="h-16 md:h-20 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <motion.h2
              key={currentRole}
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -50, rotateX: 90 }}
              transition={{ 
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="text-2xl md:text-4xl font-semibold bg-gradient-netflix bg-clip-text text-transparent"
            >
              {roles[currentRole]}
            </motion.h2>
          </motion.div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 1, 
            delay: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          I create exceptional digital experiences with modern technologies. 
          Passionate about building scalable web applications and solving complex problems.
        </motion.p>

        {/* Enhanced CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1, 
            delay: 1.4,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        >
          <motion.button
            whileHover={{ 
              scale: 1.08, 
              rotateY: 5,
              boxShadow: "0 25px 50px rgba(255,255,255,0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            className="btn-hero flex items-center gap-3 netflix-entrance"
            onClick={() => scrollToContact()}
            style={{ animationDelay: "1.6s" }}
          >
            <Mail className="w-5 h-5" />
            Get In Touch
          </motion.button>

          <motion.button
            whileHover={{ 
              scale: 1.08, 
              rotateY: -5,
              boxShadow: "0 25px 50px rgba(255,255,255,0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary flex items-center gap-3 netflix-entrance"
            style={{ animationDelay: "1.8s" }}
          >
            <Download className="w-5 h-5" />
            Download Resume
          </motion.button>
        </motion.div>

        {/* Enhanced Floating Elements */}
        <div className="absolute top-20 left-10 opacity-30">
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 15, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-20 h-20 rounded-full bg-gradient-netflix blur-md"
          />
        </div>

        <div className="absolute top-40 right-20 opacity-30">
          <motion.div
            animate={{ 
              y: [0, 25, 0],
              rotate: [0, -10, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="w-16 h-16 rounded-full bg-gradient-achievement blur-md"
          />
        </div>

        <div className="absolute bottom-40 left-20 opacity-30">
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              x: [0, 10, 0],
              rotate: [0, 20, 0]
            }}
            transition={{ 
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="w-12 h-12 rounded-full bg-primary/60 blur-md"
          />
        </div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToContact}
            animate={{ 
              y: [0, 15, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.2 }}
            className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors group"
          >
            <span className="text-sm mb-2 group-hover:text-primary">Scroll Down</span>
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(255,255,255,0.4)",
                  "0 0 0 10px rgba(255,255,255,0)",
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="rounded-full p-2"
            >
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;