import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "$1.2B+", label: "Client value generated" },
  { value: "48", label: "Flagship products shipped" },
  { value: "95%", label: "Client retention rate" },
  { value: "0.8s", label: "Average page load time" }
];

export default function Stats() {
  return (
    <section className="py-12 relative z-10 border-y border-white/5 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-white/10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center px-4"
            >
              <div className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs tracking-wider text-muted-foreground uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
