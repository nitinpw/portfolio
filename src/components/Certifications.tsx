import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react';

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const certifications = [
    {
      title: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023',
      credentialId: 'AWS-SA-2023-001',
      logo: '☁️',
      description: 'Expertise in designing distributed systems on AWS',
      skills: ['AWS', 'Cloud Architecture', 'Security', 'Scalability'],
      verified: true,
      link: 'https://aws.amazon.com/certification/'
    },
    {
      title: 'MongoDB Certified Developer',
      issuer: 'MongoDB University',
      date: '2023',
      credentialId: 'MONGO-DEV-2023-002',
      logo: '🍃',
      description: 'Advanced MongoDB development and database design',
      skills: ['MongoDB', 'Database Design', 'Aggregation', 'Performance'],
      verified: true,
      link: 'https://university.mongodb.com/'
    },
    {
      title: 'React Developer Certification',
      issuer: 'Meta (Facebook)',
      date: '2022',
      credentialId: 'META-REACT-2022-003',
      logo: '⚛️',
      description: 'Advanced React concepts and best practices',
      skills: ['React', 'JSX', 'Hooks', 'State Management'],
      verified: true,
      link: 'https://developers.facebook.com/docs/react/'
    },
    {
      title: 'Node.js Application Developer',
      issuer: 'OpenJS Foundation',
      date: '2022',
      credentialId: 'OPENJS-NODE-2022-004',
      logo: '🟢',
      description: 'Server-side JavaScript development expertise',
      skills: ['Node.js', 'Express', 'APIs', 'Microservices'],
      verified: true,
      link: 'https://openjsf.org/'
    },
    {
      title: 'Docker Certified Associate',
      issuer: 'Docker Inc.',
      date: '2022',
      credentialId: 'DOCKER-DCA-2022-005',
      logo: '🐳',
      description: 'Container orchestration and deployment',
      skills: ['Docker', 'Containers', 'Docker Compose', 'DevOps'],
      verified: true,
      link: 'https://www.docker.com/certification'
    },
    {
      title: 'Google Cloud Professional',
      issuer: 'Google Cloud',
      date: '2023',
      credentialId: 'GCP-PROF-2023-006',
      logo: '☁️',
      description: 'Cloud infrastructure and platform services',
      skills: ['GCP', 'Kubernetes', 'Cloud Functions', 'BigQuery'],
      verified: true,
      link: 'https://cloud.google.com/certification'
    }
  ];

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
    hidden: { opacity: 0, rotateY: 90 },
    visible: {
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section id="certifications" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 left-20 opacity-5">
        <motion.div
          animate={{ 
            rotate: [0, -360],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 border border-accent rounded-full"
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
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Certifications</span> & Credentials
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional certifications that validate my expertise
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6" />
          </motion.div>

          {/* Certifications Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.credentialId}
                variants={itemVariants}
                className="flip-card h-80"
              >
                <div className="flip-card-inner">
                  {/* Front of Card */}
                  <div className="flip-card-front p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-4xl">{cert.logo}</div>
                        {cert.verified && (
                          <div className="flex items-center gap-1 text-green-500">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-xs font-medium">Verified</span>
                          </div>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-foreground mb-2 leading-tight">
                        {cert.title}
                      </h3>

                      <p className="text-primary font-semibold mb-3">
                        {cert.issuer}
                      </p>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Calendar className="w-4 h-4" />
                        <span>{cert.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Award className="w-4 h-4" />
                      <span className="truncate">{cert.credentialId}</span>
                    </div>
                  </div>

                  {/* Back of Card */}
                  <div className="flip-card-back p-6 flex flex-col justify-between">
                    <div>
                      <div className="text-4xl mb-4 text-center">{cert.logo}</div>
                      
                      <p className="text-sm text-foreground mb-4 leading-relaxed">
                        {cert.description}
                      </p>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2">Skills Covered:</h4>
                        <div className="flex flex-wrap gap-1">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-1 text-xs bg-primary/20 text-primary rounded"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <motion.a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center gap-2 py-2 px-4 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Credential
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: '6+', label: 'Certifications' },
              { number: '4', label: 'Cloud Platforms' },
              { number: '100%', label: 'Verified' },
              { number: '2023', label: 'Latest Update' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Learning Path */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="mt-16 p-8 rounded-2xl bg-card border border-border"
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Continuous Learning Journey
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm constantly updating my skills and pursuing new certifications to stay at the forefront of technology.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {['Kubernetes', 'Terraform', 'GraphQL', 'Machine Learning'].map((upcoming) => (
                  <div key={upcoming} className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    {upcoming} - In Progress
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;