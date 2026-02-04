import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Mail, FileText, ExternalLink, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useJobApplications } from '@/hooks/useJobs';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { ApplicationStatus } from '@/types/database';
import { format } from 'date-fns';

export default function JobApplicants() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { applications, loading, refetch } = useJobApplications(jobId || '');
  const { toast } = useToast();
  const [jobTitle, setJobTitle] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchJobTitle = async () => {
      if (!jobId) return;
      const { data } = await supabase.from('jobs').select('title').eq('id', jobId).single();
      if (data) setJobTitle(data.title);
    };
    fetchJobTitle();
  }, [jobId]);

  const handleStatusChange = async (applicationId: string, newStatus: ApplicationStatus) => {
    const { error } = await supabase
      .from('applications')
      .update({ status: newStatus })
      .eq('id', applicationId);

    if (error) {
      toast({ title: 'Error', description: 'Failed to update status', variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Application status updated' });
      refetch();
    }
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'applied':
        return <Badge className="bg-blue-100 text-blue-700 text-[10px]">Applied</Badge>;
      case 'shortlisted':
        return <Badge className="bg-green-100 text-green-700 text-[10px]">Shortlisted</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-700 text-[10px]">Rejected</Badge>;
      case 'accepted':
        return <Badge className="bg-purple-100 text-purple-700 text-[10px]">Accepted</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-6">
      <header className="bg-hero-gradient pt-4 pb-6 px-4">
        <button
          onClick={() => navigate('/recruiter/dashboard')}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-4 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-xl font-display font-bold text-white">Applicants</h1>
          <p className="text-white/70 text-sm">{jobTitle}</p>
        </motion.div>
      </header>

      <section className="px-4 py-4">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-card rounded-xl animate-pulse" />
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-xl border border-border">
            <User className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">No applicants yet</h3>
            <p className="text-sm text-muted-foreground">Applications will appear here when job seekers apply</p>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-xl border border-border p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-sm">{app.applicant?.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Mail className="w-3 h-3" />
                        {app.applicant?.email}
                      </div>
                    </div>
                  </div>
                  {getStatusBadge(app.status)}
                </div>

                {app.cover_letter && (
                  <div className="mb-3 p-3 bg-secondary/50 rounded-lg">
                    <p className="text-xs text-muted-foreground line-clamp-2">{app.cover_letter}</p>
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <Clock className="w-3 h-3" />
                  Applied {format(new Date(app.created_at), 'MMM d, yyyy')}
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-border">
                  {app.resume_url && (
                    <Button variant="outline" size="sm" asChild className="flex-1">
                      <a href={app.resume_url} target="_blank" rel="noopener noreferrer">
                        <FileText className="w-4 h-4 mr-1" />
                        View Resume
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    </Button>
                  )}
                  <Select
                    value={app.status}
                    onValueChange={(v) => handleStatusChange(app.id, v as ApplicationStatus)}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Update status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="applied">Applied</SelectItem>
                      <SelectItem value="shortlisted">Shortlisted</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                      <SelectItem value="accepted">Accepted</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
