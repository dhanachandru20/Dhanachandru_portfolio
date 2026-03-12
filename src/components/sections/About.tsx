import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, MapPin, Code, Wrench, Briefcase } from 'lucide-react';
import { resumeData } from '@/data/resumeData';

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const highlights = [
    { icon: Code, label: 'Projects', value: resumeData.stats.projects },
    { icon: GraduationCap, label: 'Education', value: 'B.E CSE' },
    { icon: Wrench, label: 'Skills', value: resumeData.stats.skills },
    { icon: MapPin, label: 'Location', value: 'Tamil Nadu' },
  ];

  const internshipResponsibilities = [
    "Developed responsive front-end components using React based on Figma UI designs and contributed to real-time web application development.",
    "Strengthened programming skills in Python by implementing scripts, data processing tasks, and backend logic for project features.",
    "Explored AI/ML concepts and tools such as Hugging Face to understand model usage, pre-trained models, and practical AI applications.",
    "Assisted in integrating AI-based solutions into development workflows and gained exposure to real-world AI/ML project environments.",
    "Collaborated with the development team to design, test, and improve application features while following modern software development practices.",
    "Conducted research on AI tools and machine learning workflows to support intelligent application development.",
    "Learned fundamentals of Machine Learning and explored practical AI tools for real-world applications.",
    "Experimented with pre-trained models from Hugging Face to understand natural language processing and AI-driven features.",
    "Applied Python for data processing, automation, and AI experimentation tasks."
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="section-heading mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get to know more about my background, education, and what drives me as a developer.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="glow-card p-8">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {resumeData.personal.objective}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {highlights.map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <item.icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        <p className="font-semibold">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Education */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="glow-card p-6">
                <h4 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
                  <GraduationCap className="text-primary" size={22} />
                  Education
                </h4>
                {resumeData.education.map((edu, index) => (
                  <div key={index} className="timeline-item">
                    <h5 className="font-semibold">{edu.degree}</h5>
                    <p className="text-primary text-sm">{edu.period}</p>
                    <p className="text-muted-foreground text-sm">{edu.institution}</p>
                    <p className="text-accent text-sm font-medium">{edu.grade}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Internship - Full Width Professional Card */}
          <motion.div variants={itemVariants} className="mt-12">
            <div className="glow-card p-8 md:p-10 border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Briefcase size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-heading">Internship</h3>
                  <p className="text-primary font-medium">Blastout Solution – Developer Intern</p>
                </div>
              </div>
              <ul className="space-y-3">
                {internshipResponsibilities.map((resp, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.05 }}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="leading-relaxed">{resp}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
