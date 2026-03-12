import { motion } from 'framer-motion';
import { Linkedin, Mail, Phone } from 'lucide-react';
import { resumeData } from '@/data/resumeData';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <motion.a
              href="#home"
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-bold font-heading gradient-text inline-block mb-2"
            >
              DC
            </motion.a>
            <p className="text-muted-foreground text-sm flex items-center gap-1 justify-center md:justify-start">
              Made by {resumeData.personal.name}
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</a>
            <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">Projects</a>
            <a href="#skills" className="text-muted-foreground hover:text-primary transition-colors">Skills</a>
            <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
          </div>

          <div className="flex gap-4">
            <motion.a
              href={`mailto:${resumeData.personal.email}`}
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Mail size={18} />
            </motion.a>
            <motion.a
              href={`tel:${resumeData.personal.phone}`}
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Phone size={18} />
            </motion.a>
            <motion.a
              href={`https://${resumeData.personal.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Linkedin size={18} />
            </motion.a>
          </div>
        </div>

        <div className="text-center mt-8 pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">
            © {currentYear} {resumeData.personal.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
