import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-20 pb-10 bg-black relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          <div className="lg:col-span-1">
            <a href="#top" className="text-2xl font-serif font-medium tracking-wide flex items-center gap-2 mb-6">
              <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-sm"></span>
              Halo & Co.
            </a>
            <p className="text-sm text-muted-foreground mb-6">
              Designing digital flagships for the world's most ambitious companies.
            </p>
          </div>

          <div>
            <h5 className="font-medium mb-6">Navigation</h5>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#work" className="hover:text-primary transition-colors">Selected Work</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#process" className="hover:text-primary transition-colors">Methodology</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-medium mb-6">Socials</h5>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Twitter (X)</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a></li>
              <li><a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Dribbble</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Instagram</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-medium mb-6">The Studio Intel</h5>
            <p className="text-sm text-muted-foreground mb-4">
              Get our monthly dispatch on premium product design. No spam, just signal.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors"
                aria-label="Newsletter email"
                data-testid="input-newsletter-email"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-white/10 hover:bg-primary flex items-center justify-center text-white transition-colors"
                aria-label="Subscribe"
                data-testid="button-newsletter-submit"
              >
                <ArrowRight size={14} />
              </button>
            </form>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Halo & Co. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <span className="text-muted-foreground/70">Privacy Policy</span>
            <span className="text-muted-foreground/70">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
