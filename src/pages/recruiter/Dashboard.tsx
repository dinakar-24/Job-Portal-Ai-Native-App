import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Briefcase, 
  Users, 
  MoreVertical,
  Building2,
  LogOut,
  Pause,
  Play,
  Trash2,
  Edit,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
import { useRecruiterJobs } from '@/hooks/useJobs';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { JobStatus } from '@/types/database';
import { CompanyLogoUpload } from '@/components/recruiter/CompanyLogoUpload';

export default function RecruiterDashboard() {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const navigate = useNavigate();
  const { profile, company, signOut } = useAuth();
  const { jobs, loading, refetch } = useRecruiterJobs();
  const { toast } = useToast();
  const [applicationCounts, setApplicationCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchApplicationCounts = async () => {
      if (jobs.length === 0) return;

      const jobIds = jobs.map(j => j.id);
      const { data } = await supabase
        .from('applications')
        .select('job_id')
        .in('job_id', jobIds);

      if (data) {
        const counts: Record<string, number> = {};
        data.forEach(app => {
          counts[app.job_id] = (counts[app.job_id] || 0) + 1;
        });
        setApplicationCounts(counts);
      }
    };

    fetchApplicationCounts();
  }, [jobs]);

  const handleStatusChange = async (jobId: string, newStatus: JobStatus) => {
    const { error } = await supabase
      .from('jobs')
      .update({ status: newStatus })
      .eq('id', jobId);

    if (error) {
      toast({ title: 'Error', description: 'Failed to update job status', variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: `Job ${newStatus === 'paused' ? 'paused' : 'activated'}` });
      refetch();
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    const { error } = await supabase
      .from('jobs')
      .delete()
      .eq('id', jobId);

    if (error) {
      toast({ title: 'Error', description: 'Failed to delete job', variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Job deleted successfully' });
      refetch();
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const activeJobs = jobs.filter(j => j.status === 'active').length;
  const pausedJobs = jobs.filter(j => j.status === 'paused').length;
  const totalApplications = Object.values(applicationCounts).reduce((a, b) => a + b, 0);

  const getStatusBadge = (status: JobStatus) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-700 text-[10px]">Active</Badge>;
      case 'paused':
        return <Badge className="bg-yellow-100 text-yellow-700 text-[10px]">Paused</Badge>;
      case 'closed':
        return <Badge className="bg-muted text-muted-foreground text-[10px]">Closed</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <header className="bg-hero-gradient pt-4 pb-6 px-4">
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-coral-gradient rounded-xl flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-display font-bold text-white">JobFlow</span>
          </Link>
          <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-white/70 hover:text-white hover:bg-white/10">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          {company ? (
            <CompanyLogoUpload
              currentLogoUrl={logoUrl || company.logo_url}
              companyId={company.id}
              onUploadSuccess={(url) => setLogoUrl(url || null)}
            />
          ) : (
            <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center">
              <Building2 className="w-7 h-7 text-white" />
            </div>
          )}
          <div>
            <h1 className="text-lg font-display font-bold text-white">{company?.name || 'Your Company'}</h1>
            <p className="text-white/70 text-sm">{profile?.email}</p>
            {company && <p className="text-white/50 text-[10px] mt-0.5">Tap logo to change</p>}
          </div>
        </motion.div>
      </header>

      {/* Stats */}
      <section className="px-4 py-4 -mt-2">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Briefcase, label: 'Active Jobs', value: activeJobs },
            { icon: Pause, label: 'Paused', value: pausedJobs },
            { icon: Users, label: 'Applications', value: totalApplications },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-3 bg-card rounded-xl border border-border text-center"
            >
              <stat.icon className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Actions */}
      <section className="px-4 py-2">
        <Button 
          onClick={() => navigate('/recruiter/post-job')} 
          className="w-full h-11 bg-coral-gradient shadow-coral"
        >
          <Plus className="w-4 h-4 mr-2" />
          Post New Job
        </Button>
      </section>

      {/* Jobs List */}
      <section className="px-4 py-4">
        <h2 className="text-base font-semibold text-foreground mb-3">Your Job Posts</h2>
        
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-card rounded-xl animate-pulse" />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-xl border border-border">
            <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">No jobs posted yet</h3>
            <p className="text-sm text-muted-foreground mb-4">Create your first job posting to start receiving applications</p>
            <Button onClick={() => navigate('/recruiter/post-job')}>
              <Plus className="w-4 h-4 mr-2" />
              Post a Job
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {jobs.map((job) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card rounded-xl border border-border p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-foreground text-sm truncate">{job.title}</h3>
                      {getStatusBadge(job.status)}
                    </div>
                    <p className="text-xs text-muted-foreground">{job.location} • {job.job_type}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-1.5 hover:bg-secondary rounded-lg">
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => navigate(`/recruiter/edit-job/${job.id}`)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      {job.status === 'active' ? (
                        <DropdownMenuItem onClick={() => handleStatusChange(job.id, 'paused')}>
                          <Pause className="w-4 h-4 mr-2" />
                          Pause
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem onClick={() => handleStatusChange(job.id, 'active')}>
                          <Play className="w-4 h-4 mr-2" />
                          Activate
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleDeleteJob(job.id)} className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span className="text-xs">{applicationCounts[job.id] || 0} applicants</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => navigate(`/recruiter/job/${job.id}/applicants`)}
                    className="text-primary text-xs"
                  >
                    View Applicants
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
