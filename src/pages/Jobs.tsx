import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown, Building2, MapPin, IndianRupee } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { BottomNav } from '@/components/layout/BottomNav';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useJobs } from '@/hooks/useJobs';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];
const locations = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Remote'];

interface JobFilter {
  search: string;
  location: string;
  types: string[];
}

export default function Jobs() {
  const [searchParams] = useSearchParams();
  const { jobs, loading } = useJobs();
  const { profile } = useAuth();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<JobFilter>({
    search: searchParams.get('q') || '',
    location: searchParams.get('location') || '',
    types: [],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesSearch =
          job.title.toLowerCase().includes(query) ||
          job.company?.name?.toLowerCase().includes(query) ||
          job.description.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      if (filters.location) {
        const locationMatch = job.location.toLowerCase().includes(filters.location.toLowerCase());
        if (!locationMatch) return false;
      }

      if (filters.types.length > 0 && !filters.types.includes(job.job_type)) {
        return false;
      }

      return true;
    });
  }, [jobs, filters]);

  const toggleType = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type],
    }));
  };

  const clearFilters = () => {
    setFilters({ search: '', location: '', types: [] });
  };

  const activeFilterCount = filters.types.length + (filters.location ? 1 : 0);

  const formatSalary = (min: number | null, max: number | null) => {
    if (!min && !max) return null;
    const formatter = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
      notation: 'compact',
    });
    if (min && max) return `${formatter.format(min)} - ${formatter.format(max)}`;
    if (min) return `From ${formatter.format(min)}`;
    if (max) return `Up to ${formatter.format(max)}`;
    return null;
  };

  return (
    <AppShell>
      <div className="pb-20">
        {/* Search Header */}
        <div className="sticky top-0 z-40 bg-card/95 backdrop-blur-xl border-b border-border px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search jobs, companies..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="pl-10 pr-10 h-10 bg-secondary text-foreground rounded-xl text-sm"
            />
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors",
                showFilters || activeFilterCount > 0 ? "bg-primary text-primary-foreground" : "bg-secondary"
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-coral text-white text-[10px] rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Quick Location Filter */}
          <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-hide pb-1">
            {locations.map((loc) => (
              <button
                key={loc}
                onClick={() => setFilters({ ...filters, location: filters.location === loc ? '' : loc })}
                className={cn(
                  "flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap",
                  filters.location === loc
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-card border-b border-border overflow-hidden"
            >
              <div className="p-4 space-y-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Job Type</p>
                  <div className="flex flex-wrap gap-2">
                    {jobTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => toggleType(type)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                          filters.types.includes(type)
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {activeFilterCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="text-destructive">
                    <X className="w-4 h-4 mr-1" />
                    Clear All Filters
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        <div className="px-4 py-3 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filteredJobs.length}</span> jobs found
          </p>
          {profile?.user_type === 'job_seeker' && (
            <Link to="/seeker/dashboard" className="text-primary text-sm">
              My Applications
            </Link>
          )}
        </div>

        {/* Job Listings */}
        <div className="px-4 space-y-3">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-32 bg-card rounded-xl animate-pulse" />
              ))}
            </div>
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
              >
                <Link to={`/jobs/${job.id}`}>
                  <div className="bg-card rounded-xl border border-border p-4 hover:border-primary/30 transition-all">
                    <div className="flex items-start gap-3 mb-3">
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
                      </div>
                      <Badge variant="secondary" className="text-[10px] flex-shrink-0">
                        {job.job_type}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </span>
                      {formatSalary(job.salary_min, job.salary_max) && (
                        <span className="flex items-center gap-1">
                          <IndianRupee className="w-3 h-3" />
                          {formatSalary(job.salary_min, job.salary_max)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No jobs found</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {jobs.length === 0 ? 'No jobs available yet. Check back soon!' : 'Try adjusting your search or filters'}
              </p>
              {activeFilterCount > 0 && (
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
      
      <BottomNav />
    </AppShell>
  );
}
