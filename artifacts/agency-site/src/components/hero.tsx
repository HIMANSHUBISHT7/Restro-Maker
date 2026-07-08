import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import heroMockup from '@assets/generated_images/hero-dashboard.png';
import featuredMockup from '@assets/generated_images/featured-project.png';
import gridProject1 from '@assets/generated_images/grid-project-1.png';

const floatingWindows = [
  { src: heroMockup, alt: 'Analytics dashboard product mockup', url: 'app.axiomwealth.com', className: 'w-[62%] top-0 left-0 rotate-[-3deg]' },
  { src: featuredMockup, alt: 'Mobile banking app mockup', url: 'atelier.studio', className: 'w-[46%] bottom-0 right-0 rotate-[2deg]' },
  { src: gridProject1, alt: 'E-commerce storefront mockup', url: 'lexatique-cafe.com', className: 'w-[40%] top-[38%] left-[8%] rotate-[4deg]' },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % floatingWindows.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const smoothX = useSpring(mousePosition.x, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mousePosition.y, { stiffness: 50, damping: 20 });

  return (
    <section 
      id="top" 
      ref={containerRef} 
      className="relative min-h-[100dvh] pt-32 pb-20 flex flex-col justify-center overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-2 glass-panel px-4 py-2 rounded-full"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Available for new projects
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight max-w-5xl leading-[1.1] mb-8"
        >
          Build products that <span className="font-serif italic text-gradient-primary pr-2">customers</span> actually remember.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12"
        >
          A boutique digital product studio. We partner with Fortune 500s and ambitious startups to design and build world-class software.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-20"
        >
          <a
            href="#work"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-medium transition-all duration-300 ease-in-out bg-primary text-white rounded-full overflow-hidden glow-effect w-full sm:w-auto"
            data-testid="button-hero-work"
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none"></span>
            <span className="relative flex items-center gap-2">
              View Our Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium transition-all duration-300 ease-in-out bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full w-full sm:w-auto"
            data-testid="button-hero-contact"
          >
            Book a consultation
          </a>
        </motion.div>

        {/* Mockup Presentation — floating, continuously cycling windows */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: y1 }}
          className="w-full max-w-6xl relative perspective-[2000px] preserve-3d h-[340px] sm:h-[420px] md:h-[560px]"
        >
          {/* Subtle glow behind mockups */}
          <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-[40px] z-0 opacity-60" />

          <motion.div
            style={{ rotateX: smoothY, rotateY: smoothX }}
            className="relative z-10 w-full h-full"
          >
            {floatingWindows.map((window, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.div
                  key={window.url}
                  className={`absolute glass-panel rounded-xl md:rounded-2xl p-1.5 md:p-2 shadow-2xl overflow-hidden border ${window.className}`}
                  animate={{
                    y: [0, -14, 0],
                    zIndex: isActive ? 30 : 10 + index,
                    scale: isActive ? 1.06 : 0.94,
                    opacity: isActive ? 1 : 0.65,
                    borderColor: isActive ? 'hsl(var(--primary) / 0.5)' : 'hsl(0 0% 100% / 0.1)',
                  }}
                  transition={{
                    y: { duration: 5 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.6 },
                    default: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                  }}
                >
                  {/* Browser chrome */}
                  <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5">
                    <div className="w-2 h-2 rounded-full bg-red-500/80" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                    <div className="w-2 h-2 rounded-full bg-green-500/80" />
                    <span className="ml-2 text-[10px] text-muted-foreground/70 truncate">{window.url}</span>
                  </div>

                  {/* Image */}
                  <div className="relative rounded-md md:rounded-lg overflow-hidden bg-accent aspect-video border border-white/5">
                    <img
                      src={window.src}
                      alt={window.alt}
                      className="w-full h-full object-cover"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-24 w-full max-w-5xl border-t border-white/10 pt-10"
        >
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-8">
            Trusted by extraordinary teams
          </p>
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Abstract client logo representations using Lucide or basic shapes since we can't use real logos */}
            <div className="flex items-center gap-2 font-serif text-xl font-bold"><div className="w-6 h-6 rounded-sm bg-white"></div>Vortex</div>
            <div className="flex items-center gap-2 font-serif text-xl font-bold"><div className="w-6 h-6 rounded-full border-2 border-white"></div>Axiom</div>
            <div className="flex items-center gap-2 font-serif text-xl font-bold"><div className="w-6 h-6 rotate-45 border border-white"></div>Stratos</div>
            <div className="flex items-center gap-2 font-serif text-xl font-bold"><div className="w-6 h-6 rounded-tl-xl rounded-br-xl bg-white"></div>Lumina</div>
            <div className="flex items-center gap-2 font-serif text-xl font-bold"><div className="w-6 h-6 border-l-2 border-b-2 border-white"></div>Kinetix</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
