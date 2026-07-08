import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Halo & Co. didn't just redesign our platform; they completely transformed how our users perceive our brand. Their attention to microscopic details is unmatched.",
    author: "Elena Rodriguez",
    role: "VP of Product, Axiom Wealth",
    initials: "ER"
  },
  {
    quote: "Working with this team feels like having a world-class in-house design studio. They push back when needed and consistently over-deliver on the final product.",
    author: "Marcus Chen",
    role: "Founder, Vortex AI",
    initials: "MC"
  },
  {
    quote: "We hired them to build our flagship mobile app, and it immediately became the standard in our industry. Uncompromising quality from day one.",
    author: "Sarah Jenkins",
    role: "CTO, Lumina Fashion",
    initials: "SJ"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Client Feedback</h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">
            Don't just take <span className="font-serif italic text-white/70">our word</span> for it.
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel p-8 md:p-10 rounded-2xl flex flex-col justify-between"
            >
              <div className="mb-8 relative">
                <span className="absolute -top-4 -left-2 text-6xl text-white/10 font-serif font-bold leading-none">"</span>
                <p className="text-lg text-white/80 leading-relaxed relative z-10">
                  {item.quote}
                </p>
              </div>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-sm font-serif">
                  {item.initials}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{item.author}</div>
                  <div className="text-xs text-muted-foreground">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
