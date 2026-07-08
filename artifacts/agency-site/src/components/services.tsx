import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Monitor, Layers, Cpu } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Product Design',
    description: 'Beautiful, intuitive interfaces rooted in human-centered design principles and behavioral psychology.',
    features: ['UI/UX Design', 'Design Systems', 'Prototyping', 'User Research']
  },
  {
    icon: Cpu,
    title: 'Frontend Engineering',
    description: 'Performant, accessible, and scalable web applications built with modern React ecosystems.',
    features: ['React & Next.js', 'Framer Motion', 'WebGL/Three.js', 'Performance Optimization']
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Native-feeling cross-platform applications that deliver extraordinary experiences on any device.',
    features: ['React Native', 'iOS & Android', 'App Store Strategy', 'Mobile CI/CD']
  },
  {
    icon: Layers,
    title: 'Brand Identity',
    description: 'Strategic visual identities that position your product as a premium leader in your category.',
    features: ['Visual Identity', 'Motion Language', 'Brand Guidelines', 'Art Direction']
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10 border-y border-white/5 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-medium tracking-tight">
              An uncompromised approach to <span className="font-serif italic text-white/70">digital craft</span>.
            </h3>
          </div>
          <p className="text-muted-foreground max-w-sm">
            We intentionally keep our team small and our focus narrow. We only take on work where we can be extraordinary.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="group p-8 rounded-2xl glass-panel hover:bg-white/[0.04] transition-colors duration-500 flex flex-col h-full border border-white/[0.06] hover:border-white/[0.12]"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/10 group-hover:border-primary/30 group-hover:text-primary transition-all duration-500">
                  <Icon size={24} strokeWidth={1.5} className="text-white group-hover:text-primary transition-colors" />
                </div>
                <h4 className="text-xl font-medium mb-3">{service.title}</h4>
                <p className="text-sm text-muted-foreground mb-8 flex-grow">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-xs text-white/60 flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-primary/50"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
