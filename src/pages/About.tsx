import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Heart, Users, Target, Rocket, ArrowRight, Globe } from 'lucide-react';

const values = [
  { icon: Heart, title: 'People First', description: 'Meaningful work for everyone' },
  { icon: Target, title: 'Excellence', description: 'Quality in everything we do' },
  { icon: Users, title: 'Inclusion', description: 'Equal opportunities for all' },
  { icon: Rocket, title: 'Innovation', description: 'Solving real problems' },
];

const milestones = [
  { year: '2019', event: 'Founded in Bengaluru' },
  { year: '2020', event: 'Beta launch with 100 companies' },
  { year: '2021', event: 'Series A - ₹120 Cr raised' },
  { year: '2022', event: 'Reached 1 million users' },
  { year: '2023', event: 'Pan-India expansion' },
  { year: '2024', event: 'Series B - ₹400 Cr raised' },
];

export default function About() {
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
            <h1 className="text-2xl font-display font-bold text-white mb-2">
              Making Work <span className="text-coral-light">Work for Everyone</span>
            </h1>
            <p className="text-white/70 text-sm max-w-xs mx-auto">
              Connecting talented people with meaningful opportunities across India
            </p>
          </motion.div>
        </section>

        {/* Our Story */}
        <section className="px-4 py-6">
          <h2 className="text-lg font-display font-bold text-foreground mb-3">Our Story</h2>
          <p className="text-sm text-muted-foreground mb-4">
            JobFlow was born from a simple frustration: the hiring process was broken. 
            In 2019, we set out to change that with AI-powered matching that makes hiring more human.
          </p>
          <p className="text-sm text-muted-foreground">
            Today, we've helped over 50,000 people find jobs they love across India.
          </p>
        </section>

        {/* Timeline */}
        <section className="px-4 py-4">
          <div className="bg-coral-gradient rounded-2xl p-4">
            <h3 className="text-base font-semibold text-white mb-4">Our Journey</h3>
            <div className="space-y-3">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-3 items-center"
                >
                  <span className="text-coral-light font-bold text-sm">{milestone.year}</span>
                  <span className="text-white/80 text-sm">{milestone.event}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="px-4 py-6 bg-secondary/50">
          <h2 className="text-lg font-display font-bold text-foreground mb-4 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4 bg-card rounded-xl border border-border"
              >
                <div className="w-12 h-12 bg-coral-gradient rounded-xl flex items-center justify-center mx-auto mb-3">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">{value.title}</h3>
                <p className="text-xs text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-hero-gradient rounded-2xl p-6 text-center"
          >
            <Globe className="w-10 h-10 text-coral-light mx-auto mb-3" />
            <h3 className="text-lg font-display font-bold text-white mb-2">
              Join Our Mission
            </h3>
            <p className="text-white/70 text-sm mb-4">
              Start your journey to your dream job today
            </p>
            <Button className="bg-coral-gradient shadow-coral" asChild>
              <Link to="/jobs">
                Browse Jobs <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </section>
      </div>
      
      <BottomNav />
    </AppShell>
  );
}
