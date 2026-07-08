import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    desc: "Deep immersion into your domain. We align on business goals, technical constraints, and brand positioning before a single pixel is drawn."
  },
  {
    num: "02",
    title: "Concept & Architecture",
    desc: "Establishing the design system, structural foundation, and core user flows. We define the aesthetic direction and technical stack."
  },
  {
    num: "03",
    title: "Design & Production",
    desc: "Meticulous execution of every screen and state. Concurrent engineering ensures the build matches the design identically."
  },
  {
    num: "04",
    title: "QA & Deployment",
    desc: "Rigorous performance testing, accessibility audits, and final polish before a seamless transition to production."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 relative z-10 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Methodology</h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">
            Predictable excellence requires <br />
            <span className="font-serif italic text-white/70">rigorous</span> process.
          </h3>
        </div>

        <div className="relative">
          {/* Horizontal line for desktop */}
          <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="grid md:grid-cols-4 gap-12 md:gap-6 relative">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Connecting line for mobile */}
                {index !== steps.length - 1 && (
                  <div className="md:hidden absolute left-[45px] top-[90px] bottom-[-48px] w-px bg-white/10" />
                )}
                
                <div className="flex md:flex-col gap-6 md:gap-0 items-start md:items-center text-left md:text-center">
                  <div className="w-24 h-24 shrink-0 rounded-full glass-panel flex items-center justify-center text-2xl font-serif mb-0 md:mb-8 relative z-10 group hover:border-primary/50 transition-colors">
                    <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-white/40">
                      {step.num}
                    </span>
                    <div className="absolute inset-2 rounded-full border border-white/5 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  
                  <div>
                    <h4 className="text-xl font-medium mb-3">{step.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
