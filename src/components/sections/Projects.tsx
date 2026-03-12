import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, Suspense } from 'react';
import { Github } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { resumeData } from '@/data/resumeData';
import { DashboardModel, YoloModel, DatabaseModel } from '../3d/Project3DModels';

const categories = ['All', 'AI/ML', 'Database', 'Web App'];

const projectGithubLinks: Record<string, string | null> = {
  'YOLO Object Detection System': 'https://github.com/dhanachandru20/People-counting-yolov8',
  'Purchase & Discount Management System': null,
  'Bike Data Analysis Dashboard': null,
};

const Project3DPreview = ({ projectTitle }: { projectTitle: string }) => {
  const getModel = () => {
    switch (projectTitle) {
      case 'Bike Data Analysis Dashboard':
        return <DashboardModel />;
      case 'YOLO Object Detection System':
        return <YoloModel />;
      case 'Purchase & Discount Management System':
        return <DatabaseModel />;
      default:
        return null;
    }
  };

  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#8B5CF6" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3B82F6" />
        {getModel()}
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
};

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? resumeData.projects 
    : resumeData.projects.filter(p => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="section-heading mb-4">
              My <span className="gradient-text">Project</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore my portfolio of projects showcasing AI/ML, database, and web development expertise.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary hover:bg-secondary/80 text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const githubLink = projectGithubLinks[project.title];
              return (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  layout
                  className="project-card group"
                  onMouseEnter={() => setHoveredProject(project.title)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0">
                      <Project3DPreview projectTitle={project.title} />
                    </div>
                    
                    {/* Only show GitHub icon for YOLO project */}
                    {githubLink && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredProject === project.title ? 1 : 0 }}
                        className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4 transition-opacity"
                      >
                        <motion.a
                          href={githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"
                        >
                          <Github size={20} />
                        </motion.a>
                      </motion.div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-primary font-medium">{project.category}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{project.status}</span>
                    </div>
                    <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-secondary text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
