import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skills = [
    { name: 'React', level: 95, icon: '⚛️', color: 'from-blue-400 to-blue-600' },
    { name: 'Node.js', level: 90, icon: '🟢', color: 'from-green-400 to-green-600' },
    { name: 'Express', level: 88, icon: '🚀', color: 'from-gray-400 to-gray-600' },
    { name: 'MongoDB', level: 85, icon: '🍃', color: 'from-green-500 to-green-700' },
    { name: 'TypeScript', level: 92, icon: '📘', color: 'from-blue-500 to-blue-700' },
    { name: 'Next.js', level: 87, icon: '▲', color: 'from-black to-gray-800' },
    { name: 'Tailwind CSS', level: 93, icon: '🎨', color: 'from-cyan-400 to-cyan-600' },
    { name: 'Git', level: 90, icon: '📦', color: 'from-orange-400 to-orange-600' },
    { name: 'Docker', level: 80, icon: '🐳', color: 'from-blue-500 to-blue-700' },
    { name: 'AWS', level: 75, icon: '☁️', color: 'from-yellow-400 to-orange-500' },
    { name: 'PostgreSQL', level: 82, icon: '🐘', color: 'from-blue-600 to-blue-800' },
    { name: 'Python', level: 78, icon: '🐍', color: 'from-yellow-400 to-blue-500' },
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
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 right-20 opacity-5">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="w-40 h-40 border border-primary rounded-full"
        />
      </div>

      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6" />
          </motion.div>

          {/* Skills Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.08, 
                  rotate: [0, -2, 2, 0],
                  transition: { duration: 0.3 }
                }}
                className="skill-card group cursor-pointer"
              >
                <div className="text-center">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.2 + index * 0.05, duration: 0.5 }}
                    className="text-4xl mb-4 group-hover:animate-bounce-gentle"
                  >
                    {skill.icon}
                  </motion.div>

                  {/* Skill Name */}
                  <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {skill.name}
                  </h3>

                  {/* Progress Bar */}
                  <div className="relative">
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ 
                          delay: 1.2,
                          duration: 1.2,
                        }}
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                      />
                    </div>
                    
                    {/* Percentage */}
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: 1 + index * 0.05 }}
                      className="absolute -top-6 right-0 text-sm font-medium text-muted-foreground"
                    >
                      {skill.level}%
                    </motion.span>
                  </div>

                  {/* Glowing effect on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-br from-primary/10 to-accent/10" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Skills Categories */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid md:grid-cols-3 gap-8"
          >
            {[
              {
                title: 'Frontend',
                skills: ['Next.js','React.js','TypeScript','JavaScript (ES6+)','Tailwind CSS','Shadcn UI','Framer Motion'],
                color: 'from-blue-400 to-purple-600'
              },
              {
                title: 'Backend',
                skills: ['Node.js','Express.js','Next.js API Routes','MongoDB','Mongoose','NextAuth.js','REST APIs', 'Microservices', 'Redis'],
                color: 'from-green-400 to-blue-600'
              },
              {
                title: 'DevOps & Tools',
                skills: ['Docker', 'Kubernetes', 'CI/CD', 'Nginx', 'Linux', 'Monitoring'],
                color: 'from-orange-400 to-pink-600'
              }
            ].map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.5 + index * 0.2, duration: 0.8 }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
              >
                <div className={`inline-block p-3 rounded-xl bg-gradient-to-r ${category.color} mb-4`}>
                  <div className="w-6 h-6 bg-white/20 rounded" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded-full hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;