import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  MapPin,
  IndianRupee,
  Briefcase,
  Building2,
  Globe,
  Calendar,
  Share2,
  Bookmark,
  CheckCircle2,
  Upload,
  FileText,
  X,
  Check,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Job } from '@/types/database';
import { format } from 'date-fns';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { profile, user } = useAuth();
  
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchJob();
    checkApplication();
  }, [id, profile]);

  const fetchJob = async () => {
    if (!id) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('jobs')
      .select(`
        *,
        company:companies(*)
      `)
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching job:', error);
    } else {
      setJob(data);
    }
    setLoading(false);
  };

  const checkApplication = async () => {
    if (!id || !profile) return;
    
    const { data } = await supabase
      .from('applications')
      .select('id')
      .eq('job_id', id)
      .eq('applicant_id', profile.id)
      .maybeSingle();

    setHasApplied(!!data);
  };

  const formatSalary = (min: number | null, max: number | null) => {
    if (!min && !max) return 'Not disclosed';
    const formatter = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
      notation: 'compact',
    });
    if (min && max) return `${formatter.format(min)} - ${formatter.format(max)}/year`;
    if (min) return `From ${formatter.format(min)}/year`;
    if (max) return `Up to ${formatter.format(max)}/year`;
    return 'Not disclosed';
  };

  const handleApply = () => {
    if (!user) {
      toast({
        title: 'Sign in required',
        description: 'Please sign in as a job seeker to apply',
        variant: 'destructive',
      });
      navigate('/auth?type=seeker');
      return;
    }

    if (profile?.user_type !== 'job_seeker') {
      toast({
        title: 'Job seeker account required',
        description: 'Only job seekers can apply to jobs',
        variant: 'destructive',
      });
      return;
    }

    setShowApplyModal(true);
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!job || !profile) return;

    setIsSubmitting(true);

    try {
      let resumeUrl = profile.resume_url;

      // Upload resume if provided
      if (resumeFile) {
        const fileExt = resumeFile.name.split('.').pop();
        const filePath = `${profile.user_id}/${Date.now()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('resumes')
          .upload(filePath, resumeFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('resumes')
          .getPublicUrl(filePath);

        resumeUrl = publicUrl;
      }

      // Create application
      const { error } = await supabase.from('applications').insert({
        job_id: job.id,
        applicant_id: profile.id,
        resume_url: resumeUrl,
        cover_letter: coverLetter || null,
        status: 'applied',
      });

      if (error) {
        if (error.code === '23505') {
          toast({
            title: 'Already applied',
            description: 'You have already applied to this job',
            variant: 'destructive',
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: 'Application submitted!',
          description: `Your application for ${job.title} has been sent.`,
        });
        setHasApplied(true);
      }

      setShowApplyModal(false);
      setResumeFile(null);
      setCoverLetter('');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
        <BottomNav />
      </AppShell>
    );
  }

  if (!job) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <h1 className="text-xl font-bold text-foreground mb-4">Job not found</h1>
          <Button onClick={() => navigate('/jobs')}>Back to Jobs</Button>
        </div>
        <BottomNav />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="pb-24">
        {/* Hero */}
        <div className="bg-hero-gradient pt-4 pb-6 px-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-4"
          >
            <div className="w-16 h-16 rounded-xl bg-card flex items-center justify-center flex-shrink-0">
              {job.company?.logo_url ? (
                <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full rounded-xl object-cover" />
              ) : (
                <Building2 className="w-8 h-8 text-muted-foreground" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap gap-2 mb-2">
                <Badge variant="secondary" className="text-[10px]">
                  {job.job_type}
                </Badge>
              </div>
              <h1 className="text-xl font-display font-bold text-white mb-1 line-clamp-2">
                {job.title}
              </h1>
              <p className="text-white/70 text-sm">{job.company?.name}</p>
            </div>

            <div className="flex gap-2">
              <button className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <Share2 className="w-4 h-4 text-white" />
              </button>
              <button className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <Bookmark className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Quick Info */}
        <div className="px-4 py-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: MapPin, label: 'Location', value: job.location },
              { icon: IndianRupee, label: 'Salary', value: formatSalary(job.salary_min, job.salary_max) },
              { icon: Briefcase, label: 'Type', value: job.job_type },
              { icon: Calendar, label: 'Posted', value: format(new Date(job.created_at), 'MMM d, yyyy') },
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-xl p-3 border border-border"
              >
                <item.icon className="w-4 h-4 text-coral mb-1" />
                <p className="text-[10px] text-muted-foreground">{item.label}</p>
                <p className="text-xs font-medium text-foreground line-clamp-1">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="px-4 py-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-xl border border-border p-4"
          >
            <h2 className="text-base font-semibold text-foreground mb-3">About This Role</h2>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">{job.description}</p>
          </motion.div>
        </div>

        {/* Requirements */}
        {job.requirements && job.requirements.length > 0 && (
          <div className="px-4 py-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-xl border border-border p-4"
            >
              <h2 className="text-base font-semibold text-foreground mb-3">Requirements</h2>
              <ul className="space-y-2">
                {job.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-coral flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{req}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        )}

        {/* Company Info */}
        <div className="px-4 py-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-xl border border-border p-4"
          >
            <h2 className="text-base font-semibold text-foreground mb-3">About {job.company?.name}</h2>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                {job.company?.logo_url ? (
                  <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full rounded-lg object-cover" />
                ) : (
                  <Building2 className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
              <div>
                <p className="font-medium text-foreground text-sm">{job.company?.name}</p>
                {job.company?.description && (
                  <p className="text-xs text-muted-foreground line-clamp-1">{job.company.description}</p>
                )}
              </div>
            </div>
            {job.company?.website && (
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href={job.company.website} target="_blank" rel="noopener noreferrer">
                  <Globe className="w-4 h-4 mr-2" />
                  Visit Website
                </a>
              </Button>
            )}
          </motion.div>
        </div>
      </div>

      {/* Fixed Apply Button */}
      <div className="fixed bottom-16 left-0 right-0 p-4 bg-card/95 backdrop-blur-xl border-t border-border safe-area-pb">
        {hasApplied ? (
          <Button disabled className="w-full h-12 bg-secondary text-secondary-foreground">
            <Check className="w-4 h-4 mr-2" />
            Applied
          </Button>
        ) : (
          <Button onClick={handleApply} className="w-full h-12 bg-coral-gradient shadow-coral text-base">
            Apply Now
          </Button>
        )}
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-[100] flex items-end"
          onClick={() => setShowApplyModal(false)}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-card rounded-t-3xl max-h-[85vh] overflow-y-auto"
          >
            <div className="p-4 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10">
              <h2 className="text-lg font-semibold text-foreground">Apply for {job.title}</h2>
              <button onClick={() => setShowApplyModal(false)} className="p-2 hover:bg-secondary rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitApplication} className="p-4 space-y-4">
              {/* Current Resume */}
              {profile?.resume_url && !resumeFile && (
                <div className="p-3 bg-secondary/50 rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">Using your uploaded resume</p>
                  <p className="text-sm font-medium text-foreground">Or upload a different one below</p>
                </div>
              )}

              {/* Resume Upload */}
              <div>
                <Label className="text-sm font-medium">
                  Resume {!profile?.resume_url && '*'}
                </Label>
                <div className="mt-2">
                  {resumeFile ? (
                    <div className="flex items-center gap-3 p-3 bg-secondary rounded-xl">
                      <FileText className="w-8 h-8 text-primary" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{resumeFile.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setResumeFile(null)}
                        className="p-1.5 hover:bg-background rounded-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
                      <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                      <p className="text-sm font-medium text-foreground">Upload Resume</p>
                      <p className="text-xs text-muted-foreground">PDF, DOC up to 5MB</p>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setResumeFile(file);
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Cover Letter */}
              <div>
                <Label className="text-sm font-medium">Cover Letter (Optional)</Label>
                <Textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Tell the recruiter why you're a great fit for this role..."
                  className="mt-2 min-h-[120px]"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || (!profile?.resume_url && !resumeFile)}
                className="w-full h-12 bg-coral-gradient shadow-coral"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}

      <BottomNav />
    </AppShell>
  );
}
