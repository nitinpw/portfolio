import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Trophy, Star, Target, Zap, Award, Medal, Crown, Sparkles } from 'lucide-react';

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const achievements = [
    {
      icon: Crown,
      title: "Top Performer",
      description: "Ranked #1 developer in annual performance review",
      year: "2024",
      color: "from-yellow-400 to-orange-500",
      glow: "shadow-[0_0_16px_rgba(255,165,0,0.6)]"
    },
    {
      icon: Trophy,
      title: "Hackathon Winner",
      description: "First place in Global Web Dev Challenge",
      year: "2023",
      color: "from-purple-400 to-pink-500",
      glow: "shadow-[0_0_16px_rgba(168,85,247,0.6)]"
    },
    {
      icon: Star,
      title: "Innovation Award",
      description: "Best innovative solution for client project",
      year: "2023",
      color: "from-blue-400 to-cyan-500",
      glow: "shadow-[0_0_16px_rgba(59,130,246,0.6)]"
    },
    {
      icon: Target,
      title: "Project Delivery",
      description: "100% on-time delivery for 25+ projects",
      year: "2024",
      color: "from-green-400 to-emerald-500",
      glow: "shadow-[0_0_16px_rgba(34,197,94,0.6)]"
    },
    {
      icon: Zap,
      title: "Performance Boost",
      description: "Improved app performance by 300%",
      year: "2023",
      color: "from-pink-400 to-red-500",
      glow: "shadow-[0_0_16px_rgba(236,72,153,0.6)]"
    },
    {
      icon: Award,
      title: "Client Satisfaction",
      description: "5-star rating from all clients",
      year: "2024",
      color: "from-indigo-400 to-purple-500",
      glow: "shadow-[0_0_16px_rgba(99,102,241,0.6)]"
    },
    {
      icon: Medal,
      title: "Code Quality",
      description: "Zero critical bugs in production",
      year: "2024",
      color: "from-teal-400 to-blue-500",
      glow: "shadow-[0_0_16px_rgba(20,184,166,0.6)]"
    },
    {
      icon: Sparkles,
      title: "Team Leadership",
      description: "Successfully led 5+ development teams",
      year: "2023",
      color: "from-orange-400 to-pink-500",
      glow: "shadow-[0_0_16px_rgba(251,146,60,0.6)]"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      rotateX: -90,
      scale: 0.5
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
        duration: 0.8,
      },
    },
  };

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      {/* Netflix-style Background */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20"
        />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Netflix-style title entrance */}
          <motion.div 
            initial={{ opacity: 0, y: -100, rotateX: -90 }}
            animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-achievement bg-clip-text text-transparent"
              animate={inView ? {
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              } : {}}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Achievements
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              animate={inView ? { width: "6rem" } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-1 bg-gradient-netflix mx-auto rounded-full"
            />
          </motion.div>

          {/* Achievement Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  z: 50,
                }}
                className="group relative"
              >
                {/* Achievement Card */}
                <div className="relative h-80 perspective-1000">
                  <motion.div
                    whileHover={{ rotateY: 180 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="relative w-full h-full preserve-3d cursor-pointer"
                  >
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden">
                      <div className={`h-full rounded-3xl bg-gradient-to-br ${achievement.color} p-1 ${achievement.glow} transition-all duration-500`}>
                        <div className="h-full rounded-3xl bg-card/90 backdrop-blur-lg flex flex-col items-center justify-center p-6 text-center">
                          <motion.div
                            animate={{ 
                              rotate: [0, 360],
                              scale: [1, 1.1, 1]
                            }}
                            transition={{ 
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="mb-6"
                          >
                            <achievement.icon className="w-16 h-16 text-foreground" />
                          </motion.div>
                          
                          <h3 className="text-xl font-bold text-foreground mb-4">
                            {achievement.title}
                          </h3>
                          
                          <div className="text-4xl font-bold bg-gradient-netflix bg-clip-text text-transparent mb-2">
                            {achievement.year}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180">
                      <div className={`h-full rounded-3xl bg-gradient-to-br ${achievement.color} p-1 ${achievement.glow}`}>
                        <div className="h-full rounded-3xl bg-background/95 backdrop-blur-lg flex flex-col items-center justify-center p-6 text-center">
                          <div className="mb-6">
                            <achievement.icon className="w-12 h-12 text-foreground mb-4" />
                          </div>
                          
                          <h3 className="text-lg font-bold text-foreground mb-4">
                            {achievement.title}
                          </h3>
                          
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {achievement.description}
                          </p>
                          
                          <div className="mt-4 px-4 py-2 rounded-full bg-gradient-netflix text-white text-xs font-semibold">
                            {achievement.year}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Floating glow effect */}
                <motion.div
                  className={`absolute -inset-2 rounded-3xl bg-gradient-to-br ${achievement.color} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30`}
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Stats Counter */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-20 text-center"
          >
            {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "8", label: "Major Achievements" },
                { number: "100%", label: "Success Rate" },
                { number: "25+", label: "Completed Projects" },
                { number: "5", label: "Awards Won" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 1.2 + index * 0.1, duration: 0.5, type: "spring" }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-netflix bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;