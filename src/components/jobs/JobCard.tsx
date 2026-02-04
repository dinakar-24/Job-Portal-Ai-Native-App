import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, IndianRupee, Bookmark, Building2, ArrowUpRight } from 'lucide-react';
import { Job } from '@/types/job';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface JobCardProps {
  job: Job;
  variant?: 'default' | 'compact';
}

export function JobCard({ job, variant = 'default' }: JobCardProps) {
  const formatSalary = (salary: Job['salary']) => {
    const formatter = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
      notation: 'compact',
    });
    return `${formatter.format(salary.min)} - ${formatter.format(salary.max)}`;
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  return (
    <Link
      to={`/jobs/${job.id}`}
      className="group block"
    >
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className={cn(
          "bg-card rounded-2xl border border-border p-4 hover:border-primary/50 hover:shadow-lg transition-all duration-200 relative overflow-hidden",
          variant === 'compact' && "p-3"
        )}
      >
        {/* Hover Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative flex items-start gap-3">
          {/* Company Logo */}
          <div className="flex-shrink-0">
            {job.companyLogo ? (
              <img
                src={job.companyLogo}
                alt={job.company}
                className="w-12 h-12 rounded-xl object-cover shadow-sm"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-coral-gradient shadow-coral flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 text-sm flex items-center gap-1">
                  {job.title}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </h3>
                <p className="text-muted-foreground text-xs">{job.company}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex-shrink-0 p-1.5 rounded-lg hover:bg-secondary transition-all"
                onClick={(e) => {
                  e.preventDefault();
                  // Handle bookmark
                }}
              >
                <Bookmark className="w-4 h-4 text-muted-foreground hover:text-primary" />
              </motion.button>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-primary/70" />
                {job.location.split(',')[0]}
              </span>
              <span className="flex items-center gap-1">
                <IndianRupee className="w-3 h-3 text-green-500/70" />
                {formatSalary(job.salary)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-muted-foreground/70" />
                {formatDate(job.postedAt)}
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-1.5 mt-3">
              <Badge variant={job.isRemote ? 'default' : 'secondary'} className="text-[10px] px-2 py-0.5">
                {job.isRemote ? 'Remote' : 'On-site'}
              </Badge>
              <Badge variant="outline" className="text-[10px] px-2 py-0.5">{job.type}</Badge>
              <Badge variant="outline" className="text-[10px] px-2 py-0.5">{job.experienceLevel}</Badge>
            </div>

            {/* Skills */}
            {variant === 'default' && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {job.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 bg-secondary text-secondary-foreground text-[10px] rounded-full"
                  >
                    {skill}
                  </span>
                ))}
                {job.skills.length > 3 && (
                  <span className="px-2 py-0.5 text-muted-foreground text-[10px]">
                    +{job.skills.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
