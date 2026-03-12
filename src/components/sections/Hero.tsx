import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ChevronDown } from 'lucide-react';
import Scene from '../3d/Scene';
import { resumeData } from '@/data/resumeData';
import ResumeModal from '../ResumeModal';

export const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const stats = [
    { value: resumeData.stats.projects, label: 'Projects Completed' },
    { value: resumeData.stats.skills, label: 'Skills Mastered' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background z-10" />
      <div className="absolute inset-0 bg-glow-gradient z-10 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-20 pt-20">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-primary font-medium mb-4"
            >
              {resumeData.personal.email}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight mb-4"
            >
              I am {resumeData.personal.name.split(' ')[0]}
              <br />
              <span className="gradient-text">{resumeData.personal.tagline}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground text-lg max-w-xl mx-auto mb-8"
            >
              {resumeData.personal.objective}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-12 justify-center"
            >
              <a href="#contact" className="hero-btn flex items-center gap-2">
                <span>Hire Me</span>
              </a>
              <button
                onClick={() => setIsResumeOpen(true)}
                className="px-8 py-4 rounded-full border border-border hover:border-primary transition-colors flex items-center gap-2 font-medium"
              >
                <FileText size={18} />
                View Resume
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 gap-6 max-w-md mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="stat-card"
                >
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-sm">Scroll Down</span>
          <ChevronDown size={20} />
        </motion.a>
      </motion.div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
};

export default Hero;
