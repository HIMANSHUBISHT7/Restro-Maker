import React from 'react';
import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import FeaturedWork from '@/components/featured-work';
import Services from '@/components/services';
import Process from '@/components/process';
import Stats from '@/components/stats';
import Testimonials from '@/components/testimonials';
import Pricing from '@/components/pricing';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary/30">
      {/* Background ambient glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <Navbar />
      
      <main className="flex-grow z-10">
        <Hero />
        <FeaturedWork />
        <Services />
        <Process />
        <Stats />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
