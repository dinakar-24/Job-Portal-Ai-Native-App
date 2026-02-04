import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Building2, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const seekerBenefits = ['Access 50,000+ job listings', 'AI-powered job matching', 'Easy one-click applications'];
const employerBenefits = ['Reach millions of candidates', 'Advanced filtering tools', 'Dedicated support team'];

export function CTASection() {
  return (
    <section className="py-24 bg-hero-gradient relative overflow-hidden">
      {/* Animated Decorations */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-10 right-10 w-64 h-64 rounded-full bg-coral blur-3xl" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-coral blur-2xl" 
      />

      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* For Job Seekers */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border/50"
          >
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-16 h-16 bg-coral/10 rounded-2xl flex items-center justify-center mb-6"
            >
              <Briefcase className="w-8 h-8 text-coral" />
            </motion.div>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
              For Job Seekers
            </h3>
            <p className="text-muted-foreground mb-8">
              Discover opportunities that match your skills and aspirations. 
              Create your profile, upload your resume, and let employers find you.
            </p>
            <ul className="space-y-3 mb-8">
              {seekerBenefits.map((item, index) => (
                <motion.li 
                  key={item} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 text-foreground"
                >
                  <div className="w-5 h-5 rounded-full bg-coral/20 flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-coral" />
                  </div>
                  {item}
                </motion.li>
              ))}
            </ul>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button variant="hero" size="lg" asChild>
                <Link to="/auth">
                  Find Your Dream Job
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* For Employers */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-slate-dark rounded-3xl p-8 md:p-12 shadow-xl border border-white/5"
          >
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="w-16 h-16 bg-coral/20 rounded-2xl flex items-center justify-center mb-6"
            >
              <Building2 className="w-8 h-8 text-coral" />
            </motion.div>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-primary-foreground mb-4">
              For Employers
            </h3>
            <p className="text-primary-foreground/70 mb-8">
              Find the best talent for your team. Post jobs, manage applications, 
              and connect with qualified candidates effortlessly.
            </p>
            <ul className="space-y-3 mb-8">
              {employerBenefits.map((item, index) => (
                <motion.li 
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3 text-primary-foreground"
                >
                  <div className="w-5 h-5 rounded-full bg-coral/30 flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-coral" />
                  </div>
                  {item}
                </motion.li>
              ))}
            </ul>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/employers">
                  Start Hiring Today
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
