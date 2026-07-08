import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: "Growth Project",
    price: "$45k",
    period: "starting at",
    description: "Perfect for scaling startups needing a zero-to-one product launch or full redesign.",
    features: [
      "Dedicated senior design pair",
      "Full UI/UX audit & strategy",
      "Complete design system",
      "High-fidelity prototypes",
      "React/Next.js implementation"
    ],
    highlight: false,
    cta: "Book Discovery Call"
  },
  {
    name: "Studio Retainer",
    price: "$18k",
    period: "per month",
    description: "An embedded world-class product team seamlessly integrated into your workflow.",
    features: [
      "Full-stack design & dev team",
      "Continuous product iteration",
      "Weekly strategic planning",
      "Unlimited design requests",
      "Pause or cancel anytime"
    ],
    highlight: true,
    cta: "Secure Your Slot"
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "engagement",
    description: "Complex, multi-platform ecosystem design for Fortune 500 companies.",
    features: [
      "Custom team composition",
      "Multi-platform architecture",
      "Global design system scaling",
      "Executive level consulting",
      "Dedicated technical director"
    ],
    highlight: false,
    cta: "Contact Sales"
  }
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 md:py-32 relative z-10 bg-[#0a0a0a] border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Engagement Models</h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight mb-8">
            Premium value, <span className="font-serif italic text-white/70">transparently</span> priced.
          </h3>
          
          <div className="inline-flex items-center p-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <button 
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${!isAnnual ? 'bg-white text-black shadow-sm' : 'text-muted-foreground hover:text-white'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${isAnnual ? 'bg-white text-black shadow-sm' : 'text-muted-foreground hover:text-white'}`}
            >
              Annually <span className={isAnnual ? "text-primary text-xs" : "text-primary/70 text-xs"}>-15%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                tier.highlight 
                  ? 'bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border border-primary/30 shadow-[0_0_40px_-15px_rgba(255,106,45,0.2)] transform md:-translate-y-4' 
                  : 'glass-panel'
              }`}
            >
              {tier.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h4 className="text-lg font-medium text-white/80 mb-2">{tier.name}</h4>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl md:text-5xl font-serif text-white">
                    {tier.name === "Enterprise" ? tier.price : (isAnnual && tier.price.includes('k') ? `$${parseInt(tier.price.replace(/\D/g, '')) * 0.85}k` : tier.price)}
                  </span>
                  <span className="text-sm text-muted-foreground">{tier.period}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed h-10">
                  {tier.description}
                </p>
              </div>

              <div className="mb-8 flex-grow">
                <ul className="space-y-4">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-white/70">
                      <Check size={16} className="text-primary shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href="#contact"
                className={`w-full py-4 rounded-xl text-sm font-medium text-center transition-all duration-300 ${
                  tier.highlight 
                    ? 'bg-primary text-white hover:bg-primary/90 glow-effect' 
                    : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                }`}
                data-testid={`button-pricing-${tier.name.toLowerCase().replace(' ', '-')}`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
