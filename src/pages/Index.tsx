import { motion } from 'framer-motion';
import ParticleBackground from '@/components/ParticleBackground';
import Navigation from '@/components/Navigation';
import CustomCursor from '@/components/CustomCursor';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import CompetitiveProgramming from '@/components/CompetitiveProgramming';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';

const Index = () => {
  return (
    <div className="relative min-h-screen">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content with SEO structure */}
      <main className="relative z-10" role="main">
        <Hero />
        <About />
        <Skills />
        <CompetitiveProgramming />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      
      {/* Enhanced Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 py-16 bg-gradient-to-t from-card/50 to-transparent border-t border-border/30"
        role="contentinfo"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Follow Me Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-center md:text-left"
            >
              <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-6">
                Follow Me
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Let's connect! Follow me on social media for the latest updates on my projects and tech insights.
              </p>
              
              {/* Social Links */}
              <div className="flex justify-center md:justify-start gap-4">
                {[
                  { name: 'GitHub', icon: '🔗', url: 'https://github.com/nikhilkumar', color: 'hover:text-gray-600' },
                  { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/in/nikhilkumar', color: 'hover:text-blue-500' },
                  { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/nikhil_dev', color: 'hover:text-blue-400' },
                  { name: 'Instagram', icon: '📸', url: 'https://instagram.com/nikhil_dev', color: 'hover:text-pink-500' },
                  { name: 'YouTube', icon: '📺', url: 'https://youtube.com/@nikhildev', color: 'hover:text-red-500' }
                ].map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                    whileHover={{ 
                      scale: 1.2, 
                      y: -5,
                      rotate: [0, -5, 5, 0]
                    }}
                    whileTap={{ scale: 0.9 }}
                    className={`flex items-center justify-center w-12 h-12 rounded-full bg-card border border-border text-xl transition-all duration-300 ${social.color} hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20`}
                    aria-label={`Follow me on ${social.name}`}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-center"
            >
              <h3 className="text-2xl font-bold mb-6 text-foreground">Quick Links</h3>
              <div className="space-y-3">
                {[
                  { name: 'About Me', href: '#about' },
                  { name: 'My Skills', href: '#skills' },
                  { name: 'Projects', href: '#projects' },
                  { name: 'Experience', href: '#experience' },
                  { name: 'Contact', href: '#contact' }
                ].map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                    whileHover={{ x: 5, color: 'hsl(var(--primary))' }}
                    className="block text-muted-foreground hover:text-primary transition-all duration-300 font-medium"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-center md:text-right"
            >
              <h3 className="text-2xl font-bold mb-6 text-foreground">Get In Touch</h3>
              <div className="space-y-4">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center justify-center md:justify-end gap-3"
                >
                  <span className="text-lg">📧</span>
                  <a 
                    href="mailto:nitin@example.com" 
                    className="text-muted-foreground hover:text-primary transition-colors font-medium"
                  >
                    nitin@example.com
                  </a>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center justify-center md:justify-end gap-3"
                >
                  <span className="text-lg">📱</span>
                  <span className="text-muted-foreground font-medium">+91 12345 67890</span>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center justify-center md:justify-end gap-3"
                >
                  <span className="text-lg">📍</span>
                  <span className="text-muted-foreground font-medium">India</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-12 pt-8 border-t border-border/50 text-center"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent"
              >
                &lt;NK/&gt;
              </motion.div>
              
              <p className="text-muted-foreground text-sm">
                © 2024 Nitin Kumar. Crafted with 💙 using React & TypeScript
              </p>
              
              <div className="flex gap-4 text-xs">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms</a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Background Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </motion.footer>
    </div>
  );
};

export default Index;
