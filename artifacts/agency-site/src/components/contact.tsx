import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email address'),
  budget: z.string().min(1, 'Please select a budget range'),
  message: z.string().min(10, 'Please tell us a bit more about your project')
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: FormValues) => {
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Form submitted:', data);
    setIsSuccess(true);
    reset();
    
    // Reset success state after a few seconds
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative z-10 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-full h-[500px] bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 md:gap-24">
          
          <div className="md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
                Let's build something <span className="font-serif italic text-gradient-primary">extraordinary</span>.
              </h2>
              <p className="text-lg text-muted-foreground mb-12 max-w-md">
                We're currently accepting new projects for Q3. Fill out the form, and our partners will get back to you within 24 hours.
              </p>

              <div className="space-y-8">
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest mb-2">Email</div>
                  <a href="mailto:hello@haloco.com" className="text-xl font-medium hover:text-primary transition-colors">hello@haloco.com</a>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest mb-2">Studio</div>
                  <address className="text-xl font-medium not-italic">
                    100 Market St, Suite 400<br />
                    San Francisco, CA 94104
                  </address>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden"
            >
              <AnimatePresence>
                {isSuccess && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    aria-live="polite"
                    className="absolute inset-0 bg-[#101010] z-20 flex flex-col items-center justify-center text-center p-8"
                  >
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 20 }}
                      className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 text-primary"
                    >
                      <CheckCircle2 size={40} />
                    </motion.div>
                    <h3 className="text-2xl font-medium mb-3">Request Received</h3>
                    <p className="text-muted-foreground">
                      Thank you for your interest. A partner will be in touch shortly to schedule a discovery call.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-white/80">Full Name</label>
                  <input 
                    {...register('name')}
                    id="name"
                    type="text" 
                    className={`w-full bg-black/20 border ${errors.name ? 'border-destructive' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors`}
                    placeholder="Jane Doe"
                    data-testid="input-name"
                  />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-white/80">Work Email</label>
                  <input 
                    {...register('email')}
                    id="email"
                    type="email" 
                    className={`w-full bg-black/20 border ${errors.email ? 'border-destructive' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors`}
                    placeholder="jane@company.com"
                    data-testid="input-email"
                  />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="budget" className="text-sm font-medium text-white/80">Project Budget</label>
                  <select 
                    {...register('budget')}
                    id="budget"
                    className={`w-full bg-black/20 border ${errors.budget ? 'border-destructive' : 'border-white/10'} rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors`}
                    data-testid="select-budget"
                  >
                    <option value="" disabled className="bg-[#101010]">Select a range</option>
                    <option value="25k-50k" className="bg-[#101010]">$25k - $50k</option>
                    <option value="50k-100k" className="bg-[#101010]">$50k - $100k</option>
                    <option value="100k+" className="bg-[#101010]">$100k+</option>
                  </select>
                  {errors.budget && <p className="text-xs text-destructive mt-1">{errors.budget.message}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-white/80">Project Details</label>
                  <textarea 
                    {...register('message')}
                    id="message"
                    rows={4}
                    className={`w-full bg-black/20 border ${errors.message ? 'border-destructive' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors resize-none`}
                    placeholder="Tell us about your goals, timeline, and what you're looking to achieve..."
                    data-testid="textarea-message"
                  ></textarea>
                  {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-4 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed group glow-effect"
                  data-testid="button-submit-contact"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      Submit Request
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
