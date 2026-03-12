import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Palette, Code, Layout, Smartphone } from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Creating intuitive and visually stunning user interfaces with a focus on user experience, prototyping, and user research principles.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'Building modern, responsive web applications using React.js, JavaScript, and cutting-edge web technologies.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Layout,
    title: 'Branding Design',
    description: 'Crafting unique brand identities through thoughtful design, from logos to complete visual systems using Figma and Adobe tools.',
    color: 'from-orange-500 to-yellow-500'
  },
  {
    icon: Smartphone,
    title: 'App Design',
    description: 'Designing mobile-first experiences with Flutter implementation, focusing on seamless user journeys and modern aesthetics.',
    color: 'from-green-500 to-emerald-500'
  }
];

export const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeService, setActiveService] = useState(0);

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
    <section id="services" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="section-heading mb-4">
              My Quality <span className="gradient-text">Services</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I bring your ideas to life in the form of a unique web project that inspires you, and your customers.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Service list */}
            <motion.div variants={itemVariants} className="space-y-4">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  onClick={() => setActiveService(index)}
                  className={`glow-card p-6 cursor-pointer transition-all duration-300 ${
                    activeService === index 
                      ? 'border-l-4 border-primary bg-primary/10' 
                      : 'hover:bg-secondary/50'
                  }`}
                  whileHover={{ x: 10 }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                      <service.icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold font-heading">{service.title}</h3>
                      {activeService === index && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="text-muted-foreground text-sm mt-2"
                        >
                          {service.description}
                        </motion.p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Right - Active service details */}
            <motion.div variants={itemVariants} className="lg:pl-8">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="glow-card p-8"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${services[activeService].color} flex items-center justify-center mb-6`}>
                  {(() => {
                    const Icon = services[activeService].icon;
                    return <Icon size={32} className="text-white" />;
                  })()}
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4">
                  {services[activeService].title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {services[activeService].description}
                </p>
                <p className="text-muted-foreground text-sm">
                  I create complete, user-experience-first solutions that connect to millions of people and help businesses grow.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
