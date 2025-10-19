import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
  title: 'Full Stack Developer (E-commerce Project)',
  company: 'Self-Employed',
  period: "jun'2025 - oct'2025",
  location: 'Remote',
  type: 'Project',
  description: [
    'Developed a full-featured e-commerce web application with product listings, cart, and checkout',
    'Implemented secure user authentication and authorization using JWT and bcrypt',
    'Integrated Stripe payment gateway for seamless transactions',
    'Built admin dashboard for product management and order tracking',
    'Deployed the application on Vercel (frontend) and Render (backend) with CI/CD pipeline'
  ],
  technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT','Bootstrap', 'Stripe', 'TailwindCSS'],
  achievements: 'Deployed production-ready e-commerce platform with authentication and payment system'
}
    // {
    //   title: 'Full Stack Developer',
    //   company: 'StartupHub Inc.',
    //   period: '2020 - 2022',
    //   location: 'New York, NY',
    //   type: 'Full-time',
    //   description: [
    //     'Developed and maintained multiple client projects using MERN stack',
    //     'Implemented responsive web designs and optimized for mobile devices',
    //     'Built RESTful APIs and integrated third-party services',
    //     'Collaborated with designers and product managers in agile environment'
    //   ],
    //   technologies: ['React', 'MongoDB', 'Express.js', 'Node.js', 'Tailwind CSS'],
    //   achievements: '15+ successful project deliveries'
    // },
    // {
    //   title: 'Junior Web Developer',
    //   company: 'Digital Agency Pro',
    //   period: '2019 - 2020',
    //   location: 'Los Angeles, CA',
    //   type: 'Full-time',
    //   description: [
    //     'Built responsive websites and web applications for various clients',
    //     'Worked with HTML, CSS, JavaScript, and modern frameworks',
    //     'Participated in code reviews and followed industry best practices',
    //     'Assisted in database design and optimization'
    //   ],
    //   technologies: ['JavaScript', 'HTML/CSS', 'React', 'MySQL', 'Git'],
    //   achievements: '20+ client websites delivered'
    // },
    // {
    //   title: 'Frontend Developer Intern',
    //   company: 'WebDesign Studio',
    //   period: '2018 - 2019',
    //   location: 'Remote',
    //   type: 'Internship',
    //   description: [
    //     'Created interactive user interfaces using modern web technologies',
    //     'Collaborated with senior developers on large-scale projects',
    //     'Learned industry standards and development workflows',
    //     'Contributed to open-source projects'
    //   ],
    //   technologies: ['JavaScript', 'CSS3', 'HTML5', 'Bootstrap', 'jQuery'],
    //   achievements: 'Converted to full-time role'
    // }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-40 left-0 opacity-5">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="w-60 h-60 border border-accent rounded-full"
        />
      </div>

      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {/* Section Title */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              My professional journey and key achievements
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6" />
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.company}-${exp.period}`}
                  variants={itemVariants}
                  className="relative timeline-item"
                >
                  {/* Timeline Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
                    className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg"
                  />

                  {/* Experience Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="ml-20 p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
                  >
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-lg font-semibold text-accent mt-1">
                          <span>{exp.company}</span>
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 mt-2 md:mt-0 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Type Badge */}
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {exp.type}
                      </span>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 mb-6 text-muted-foreground">
                      {exp.description.map((item, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: 20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.8 + index * 0.2 + idx * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 1 + index * 0.1 }}
                            className="px-3 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                      <div className="flex items-center gap-2 text-sm font-medium text-primary">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        Key Achievement: {exp.achievements}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;