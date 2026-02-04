import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  Zap, 
  BarChart3, 
  Shield, 
  CheckCircle2,
  ArrowRight,
  Building2,
} from 'lucide-react';

const features = [
  { icon: Target, title: 'Smart Matching', description: 'AI-powered candidate matching' },
  { icon: Zap, title: 'Quick Posting', description: 'Post jobs in minutes' },
  { icon: BarChart3, title: 'Analytics', description: 'Track hiring metrics' },
  { icon: Shield, title: 'Verified', description: 'Quality candidates only' },
];

export default function Employers() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <AppShell>
      <div className="pb-20">
        {/* Hero */}
        <section className="bg-hero-gradient pt-6 pb-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-14 h-14 bg-coral/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-7 h-7 text-coral-light" />
            </div>
            <h1 className="text-2xl font-display font-bold text-white mb-2">
              Hire Top Talent
            </h1>
            <p className="text-white/70 text-sm mb-6 max-w-xs mx-auto">
              Connect with qualified candidates and build your dream team
            </p>
            <Button className="bg-coral-gradient shadow-coral" asChild>
              <Link to="/auth">
                Start Hiring <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </section>

        {/* Stats */}
        <section className="px-4 py-6 bg-card border-b border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { value: '10K+', label: 'Jobs' },
              { value: '50K+', label: 'Hired' },
              { value: '95%', label: 'Satisfaction' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="px-4 py-6">
          <h2 className="text-lg font-display font-bold text-foreground mb-4">Why JobFlow?</h2>
          <div className="grid grid-cols-2 gap-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-card rounded-xl border border-border"
              >
                <div className="w-10 h-10 bg-coral-gradient rounded-xl flex items-center justify-center mb-3">
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-6 bg-secondary/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-hero-gradient rounded-2xl p-6 text-center"
          >
            <h3 className="text-lg font-display font-bold text-white mb-2">
              Ready to Start Hiring?
            </h3>
            <p className="text-white/70 text-sm mb-4">
              Post jobs and connect with qualified candidates today
            </p>
            <Button className="bg-white text-slate-dark hover:bg-white/90" asChild>
              <Link to="/auth">Get Started Free</Link>
            </Button>
          </motion.div>
        </section>
      </div>
      
      <BottomNav />
    </AppShell>
  );
}
