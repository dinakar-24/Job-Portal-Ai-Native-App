import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, ArrowRight, TrendingUp, Users, Briefcase, Star, User, Building2 } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useJobs } from '@/hooks/useJobs';

const stats = [
  { icon: Briefcase, value: '10K+', label: 'Active Jobs' },
  { icon: Users, value: '5K+', label: 'Companies' },
  { icon: TrendingUp, value: '50K+', label: 'Hired' },
];

const categories = [
  { label: 'Engineering', emoji: '💻', count: 2400 },
  { label: 'Design', emoji: '🎨', count: 1850 },
  { label: 'Marketing', emoji: '📈', count: 980 },
  { label: 'Sales', emoji: '💼', count: 1200 },
  { label: 'Data Science', emoji: '📊', count: 750 },
  { label: 'Product', emoji: '🚀', count: 640 },
];

export default function Index() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { jobs } = useJobs();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/jobs?q=${encodeURIComponent(searchQuery)}`);
  };

  const featuredJobs = jobs.slice(0, 4);

  return (
    <AppShell>
      <div className="pb-20">
        {/* Hero Section */}
        <section className="bg-hero-gradient pt-6 pb-8 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6"
          >
            <h1 className="text-2xl font-display font-bold text-white mb-2">
              Find Your <span className="text-coral-light">Dream Job</span>
            </h1>
            <p className="text-white/70 text-sm">
              Connect with top recruiters in India
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSearch}
            className="space-y-3"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search jobs, skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-card text-foreground rounded-xl"
              />
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Location"
                  className="pl-10 h-10 bg-card/80 text-foreground rounded-xl text-sm"
                />
              </div>
              <Button type="submit" className="bg-coral-gradient shadow-coral h-10 px-6">
                Search
              </Button>
            </div>
          </motion.form>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-3 gap-4 mt-6"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-xl font-bold text-coral-light">{stat.value}</div>
                <div className="text-[10px] text-white/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* Quick Actions */}
        {!profile && (
          <section className="px-4 py-4">
            <div className="grid grid-cols-2 gap-3">
              <Link to="/auth?type=seeker">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 bg-card rounded-xl border border-border"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">Job Seeker</h3>
                  <p className="text-xs text-muted-foreground">Find your next role</p>
                </motion.div>
              </Link>
              <Link to="/auth?type=recruiter">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 bg-card rounded-xl border border-border"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">Recruiter</h3>
                  <p className="text-xs text-muted-foreground">Post jobs & hire</p>
                </motion.div>
              </Link>
            </div>
          </section>
        )}

        {/* Categories */}
        <section className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-bold text-foreground">Categories</h2>
            <Link to="/jobs" className="text-primary text-sm flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                to={`/jobs?q=${encodeURIComponent(cat.label)}`}
                className="flex-shrink-0"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-3 bg-card rounded-xl border border-border hover:border-primary/30 transition-all"
                >
                  <span className="text-lg">{cat.emoji}</span>
                  <div>
                    <p className="text-xs font-medium text-foreground">{cat.label}</p>
                    <p className="text-[10px] text-muted-foreground">{cat.count} jobs</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Jobs */}
        {featuredJobs.length > 0 && (
          <section className="px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-primary" />
                <h2 className="text-lg font-display font-bold text-foreground">Featured Jobs</h2>
              </div>
              <Link to="/jobs" className="text-primary text-sm flex items-center gap-1">
                See All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            
            <div className="space-y-3">
              {featuredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link to={`/jobs/${job.id}`}>
                    <div className="bg-card rounded-xl border border-border p-4 hover:border-primary/30 transition-all">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          {job.company?.logo_url ? (
                            <img src={job.company.logo_url} alt="" className="w-full h-full rounded-xl object-cover" />
                          ) : (
                            <Building2 className="w-6 h-6 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground text-sm line-clamp-1">{job.title}</h3>
                          <p className="text-xs text-muted-foreground">{job.company?.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{job.location}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="px-4 py-6">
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
              Post jobs and connect with top talent
            </p>
            <Button className="bg-white text-slate-dark hover:bg-white/90" asChild>
              <Link to="/auth?type=recruiter">For Recruiters</Link>
            </Button>
          </motion.div>
        </section>
      </div>
      
      <BottomNav />
    </AppShell>
  );
}
