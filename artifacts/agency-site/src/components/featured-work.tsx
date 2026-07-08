import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import featuredMockup from '@assets/generated_images/featured-project.png';
import gridProject1 from '@assets/generated_images/grid-project-1.png';
import gridProject2 from '@assets/generated_images/grid-project-2.png';

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};

export default function FeaturedWork() {
  return (
    <section id="work" className="py-24 md:py-32 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Selected Work</h2>
            <h3 className="text-4xl md:text-5xl font-medium tracking-tight">
              Where <span className="font-serif italic text-white/70">form</span> meets function at scale.
            </h3>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 text-sm font-medium border-b border-white/20 pb-1 hover:border-primary hover:text-primary transition-colors">
            View all projects
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

        {/* Featured Case Study */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="group relative rounded-3xl overflow-hidden glass-panel border border-white/10 mb-8 md:mb-12"
        >
          <div className="flex flex-col lg:flex-row h-full">
            {/* Content Side */}
            <div className="p-8 md:p-12 lg:w-2/5 flex flex-col justify-between z-10 relative">
              <div>
                <div className="flex gap-3 mb-8 flex-wrap">
                  <span className="px-3 py-1 rounded-full border border-white/10 text-xs text-white/70 bg-white/5 backdrop-blur-md">Fintech</span>
                  <span className="px-3 py-1 rounded-full border border-white/10 text-xs text-white/70 bg-white/5 backdrop-blur-md">Mobile App</span>
                </div>
                <h4 className="text-3xl font-medium mb-4">Axiom Wealth</h4>
                <p className="text-muted-foreground mb-8">
                  Redefining private banking for the digital age. A comprehensive wealth management platform designed for ultra-high-net-worth individuals.
                </p>
                
                <div className="grid grid-cols-2 gap-6 mb-12">
                  <div>
                    <div className="text-2xl font-serif text-white mb-1">+$2.4B</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">AUM Growth</div>
                  </div>
                  <div>
                    <div className="text-2xl font-serif text-white mb-1">4.9/5</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">App Store</div>
                  </div>
                </div>
              </div>
              
              <a href="#contact" className="inline-flex items-center gap-2 text-primary font-medium group-hover:text-secondary transition-colors w-fit">
                Read Case Study
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
            
            {/* Image Side */}
            <div className="lg:w-3/5 relative overflow-hidden bg-accent lg:border-l border-white/5">
              <div className="absolute inset-0 bg-gradient-to-r from-[#141414] to-transparent z-10 opacity-0 lg:opacity-100 hidden lg:block w-24"></div>
              <img 
                src={featuredMockup} 
                alt="Axiom Wealth Mobile App Mockup" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <motion.a
            href="#contact"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
          >
            <div className="relative rounded-2xl overflow-hidden glass-panel mb-6 aspect-[4/3]">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src={gridProject1} 
                alt="Lumina E-commerce" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-medium mb-2 group-hover:text-primary transition-colors">Lumina Fashion</h4>
                <p className="text-sm text-muted-foreground">High-performance headless e-commerce.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:text-primary transition-all">
                <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.a>

          <motion.a
            href="#contact"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl md:mt-12"
          >
            <div className="relative rounded-2xl overflow-hidden glass-panel mb-6 aspect-[4/3]">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src={gridProject2} 
                alt="Vortex SaaS" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-medium mb-2 group-hover:text-primary transition-colors">Vortex AI</h4>
                <p className="text-sm text-muted-foreground">Generative workspace interface design.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:text-primary transition-all">
                <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
