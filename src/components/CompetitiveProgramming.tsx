import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Trophy, Star, Target, Zap, Code, Medal, Award, Clock, TrendingUp, Users, Calendar, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CompetitiveProgramming = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const platforms = [
    {
      name: 'Codeforces',
      rating: 1650,
      maxRating: 1750,
      rank: 'Specialist',
      icon: '🔥',
      color: 'from-red-400 to-orange-500',
      contests: 85,
      solved: 450,
      url: 'https://codeforces.com'
    },
    {
      name: 'LeetCode',
      rating: 1890,
      maxRating: 1950,
      rank: 'Knight',
      icon: '⚔️',
      color: 'from-yellow-400 to-orange-500',
      contests: 42,
      solved: 680,
      url: 'https://leetcode.com'
    },
    {
      name: 'CodeChef',
      rating: 1820,
      maxRating: 1880,
      rank: '4★',
      icon: '👨‍🍳',
      color: 'from-brown-400 to-orange-600',
      contests: 35,
      solved: 320,
      url: 'https://codechef.com'
    },
    {
      name: 'AtCoder',
      rating: 1245,
      maxRating: 1340,
      rank: 'Brown',
      icon: '🎯',
      color: 'from-amber-600 to-orange-700',
      contests: 28,
      solved: 180,
      url: 'https://atcoder.jp'
    }
  ];

  const achievements = [
    {
      icon: Trophy,
      title: 'Contest Winner',
      description: 'Won 3 local programming contests',
      date: '2024'
    },
    {
      icon: Medal,
      title: 'Top 100 Global',
      description: 'Reached top 100 in CodeForces Global Round',
      date: '2023'
    },
    {
      icon: Star,
      title: 'Problem Setter',
      description: 'Set problems for university contest',
      date: '2024'
    },
    {
      icon: Target,
      title: '1000+ Problems',
      description: 'Solved 1000+ algorithmic problems',
      date: '2024'
    }
  ];

  const skills = [
    'Dynamic Programming', 'Graph Algorithms', 'Data Structures',
    'Greedy Algorithms', 'Number Theory', 'Computational Geometry',
    'String Algorithms', 'Tree Algorithms', 'Segment Trees', 'Binary Search'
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
      y: 50,
      rotateX: -30
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section id="competitive-programming" className="py-20 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            background: [
              'linear-gradient(45deg, transparent, hsl(var(--primary) / 0.1), transparent)',
              'linear-gradient(45deg, transparent, hsl(var(--accent) / 0.1), transparent)',
              'linear-gradient(45deg, transparent, hsl(var(--primary) / 0.1), transparent)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        {/* Code-like floating elements */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/20 font-mono text-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['if', 'for', '{}', '[]', 'dp', 'bfs', 'dfs', 'sort'][Math.floor(Math.random() * 8)]}
          </motion.div>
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
          {/* Section Title */}
          <motion.div 
            initial={{ opacity: 0, y: -50, rotateX: -90 }}
            animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Competitive
              </span>{' '}
              <span className="text-foreground">Programming</span>
            </motion.h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              Passionate problem solver with experience in algorithmic challenges across multiple platforms
            </p>
            <motion.div 
              initial={{ width: 0 }}
              animate={inView ? { width: "8rem" } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-1 bg-gradient-primary mx-auto rounded-full"
            />
          </motion.div>

          {/* Platforms Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  z: 50,
                }}
                className="group relative bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-500"
              >
                <div className="text-center">
                  {/* Platform Icon */}
                  <div className="text-4xl mb-4 group-hover:animate-bounce-gentle">
                    {platform.icon}
                  </div>
                  
                  {/* Platform Name */}
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {platform.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="mb-4">
                    <div className={`text-2xl font-bold bg-gradient-to-r ${platform.color} bg-clip-text text-transparent`}>
                      {platform.rating}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Max: {platform.maxRating}
                    </div>
                    <div className="text-sm font-medium text-primary">
                      {platform.rank}
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Contests:</span>
                      <span className="font-medium">{platform.contests}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Solved:</span>
                      <span className="font-medium">{platform.solved}</span>
                    </div>
                  </div>
                  
                  {/* Visit Profile Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-primary/10 transition-colors"
                    onClick={() => window.open(platform.url, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Profile
                  </Button>
                </div>

                {/* Glow effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${platform.color} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              </motion.div>
            ))}
          </motion.div>

          {/* Skills Section */}
          <motion.div
            variants={itemVariants}
            className="mb-16"
          >
            <h3 className="text-3xl font-bold text-center mb-8">
              <span className="gradient-text">Algorithmic Skills</span>
            </h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                  whileHover={{ 
                    scale: 1.1,
                    backgroundColor: 'hsl(var(--primary) / 0.1)'
                  }}
                  className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-medium hover:text-primary transition-all duration-300 cursor-pointer"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                }}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-500 text-center"
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                  className="mb-4 inline-block"
                >
                  <achievement.icon className="w-12 h-12 text-primary" />
                </motion.div>
                
                <h4 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {achievement.title}
                </h4>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {achievement.description}
                </p>
                
                <div className="text-xs text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full inline-block">
                  {achievement.date}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompetitiveProgramming;