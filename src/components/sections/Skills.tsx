import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { resumeData } from '@/data/resumeData';
import Skill3DExperience from '../3d/Skill3DExperience';

const toolIcons: Record<string, string> = {
  'Git': '🔀',
  'GitHub': '🐙',
  'Figma': '🎨',
  'Cursor': '⌨️',
  'Adobe Express': '🎯',
  'Canva': '✨'
};

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedSkill, setSelectedSkill] = useState<{ name: string; icon: string } | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="section-heading mb-4">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A showcase of my technical expertise and tools I work with.
            </p>
          </motion.div>

          {/* Technical Skills */}
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
            {resumeData.technicalSkills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSkill({ name: skill.name, icon: skill.icon })}
                className="skill-card cursor-pointer group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{skill.icon}</div>
                <h4 className="font-semibold">{skill.name}</h4>
              </motion.div>
            ))}
          </div>

          {/* Tools & Soft Skills */}
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div variants={itemVariants} className="glow-card p-8">
              <h3 className="text-2xl font-bold font-heading mb-6">Tools & Platforms</h3>
              <div className="grid grid-cols-2 gap-4">
                {resumeData.tools.map((tool) => (
                  <motion.div
                    key={tool}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <span className="text-2xl">{toolIcons[tool] || '🔧'}</span>
                    <span className="font-medium">{tool}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glow-card p-8">
              <h3 className="text-2xl font-bold font-heading mb-6">Soft Skills</h3>
              <div className="flex flex-wrap gap-3">
                {resumeData.softSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    className="px-5 py-3 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <Skill3DExperience skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
    </section>
  );
};

export default Skills;
