import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Zap, Users, Award } from 'lucide-react';
import myPic from '../assets/myPic1.jpg';



const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  const stats = [
    { icon: Code, label: 'Projects Completed', value: '5+' },
    { icon: Zap, label: 'Technologies Mastered', value: '15+' },
    { icon: Users, label: 'Happy Clients', value: '10+' },
    { icon: Award, label: 'Certifications', value: '10+' },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 opacity-10">
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-32 h-32 rounded-full border-2 border-primary"
        />
      </div>

      <div className="absolute bottom-20 right-10 opacity-10">
        <motion.div
          animate={{ 
            rotate: [360, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-24 h-24 rounded-full border-2 border-accent"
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
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Profile Image */}
            <motion.div 
              variants={itemVariants}
              className="relative"
            >
              <div className="relative group">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10"
                >
                  <div className="w-80 h-120 mx-auto rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 p-1">
                    <div className="w-full h-full rounded-3xl bg-card flex items-center justify-center  overflow-hidden">
                        <img src={myPic} alt="Profile"  className="w-full h-full object-cover rounded-3xl" />
                  
                    </div>
                  </div>
                </motion.div>
                
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/10 rounded-full blur-xl" />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Passionate Full Stack Developer
              </h3>
              
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  I'm a dedicated full-stack developer with a passion for creating 
                  innovative web solutions. With expertise in the MERN stack and modern 
                  web technologies, I transform complex problems into elegant, 
                  user-friendly applications.
                </p>
                
                <p>
                  My journey in web development began with curiosity and has evolved 
                  into a career focused on continuous learning and pushing the boundaries 
                  of what's possible with code.
                </p>
                
                <p>
                  When I'm not coding, you'll find me exploring new technologies, 
                  contributing to open-source projects, or sharing knowledge with 
                  the developer community.
                </p>
              </div>

              {/* Skills Highlights */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Frontend</h4>
                  <p className="text-sm text-muted-foreground">Next.js, React.js,TypeScript, Tailwind CSS, HTML5, CSS3, JavaScript (ES6+), and Shadcn UI,Framer Motion </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Backend</h4>
                  <p className="text-sm text-muted-foreground">Node.js,Express.js,Next.js API Routes,MongoDB,Mongoose,NextAuth.js(for authentication)</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Tools</h4>
                  <p className="text-sm text-muted-foreground">Git, Docker, AWS</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Design</h4>
                  <p className="text-sm text-muted-foreground">Tailwind, Figma, UI/UX, Framer Motion</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                className="text-center group"
              >
                <div className="relative mb-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300"
                  >
                    <stat.icon className="w-8 h-8 text-primary" />
                  </motion.div>
                </div>
                <h4 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  {stat.value}
                </h4>
                <p className="text-muted-foreground text-sm font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;