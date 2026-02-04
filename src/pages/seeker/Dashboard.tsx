import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Briefcase, 
  FileText, 
  Clock, 
  User,
  LogOut,
  MapPin,
  Building2,
  Upload,
  CheckCircle,
  XCircle,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useApplications } from '@/hooks/useJobs';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ApplicationStatus } from '@/types/database';

export default function SeekerDashboard() {
  const navigate = useNavigate();
  const { profile, signOut, refreshProfile } = useAuth();
  const { applications, loading } = useApplications();
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profile) return;

    setIsUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `${profile.user_id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('resumes')
        .getPublicUrl(filePath);

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ resume_url: publicUrl })
        .eq('id', profile.id);

      if (updateError) throw updateError;

      await refreshProfile();
      toast({ title: 'Success', description: 'Resume uploaded successfully!' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'applied':
        return <Badge className="bg-blue-100 text-blue-700 text-[10px]">Applied</Badge>;
      case 'shortlisted':
        return <Badge className="bg-emerald-100 text-emerald-700 text-[10px]">Shortlisted</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-700 text-[10px]">Rejected</Badge>;
      case 'accepted':
        return <Badge className="bg-purple-100 text-purple-700 text-[10px]">Accepted</Badge>;
    }
  };

  const getStatusIcon = (status: ApplicationStatus) => {
    switch (status) {
      case 'applied':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'shortlisted':
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'accepted':
        return <CheckCircle className="w-4 h-4 text-purple-500" />;
    }
  };

  const appliedCount = applications.filter(a => a.status === 'applied').length;
  const shortlistedCount = applications.filter(a => a.status === 'shortlisted').length;
  const acceptedCount = applications.filter(a => a.status === 'accepted').length;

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
          <div className="w-14 h-14 bg-coral-gradient rounded-full flex items-center justify-center">
            <User className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-display font-bold text-white">{profile?.name}</h1>
            <p className="text-white/70 text-sm">{profile?.email}</p>
          </div>
        </motion.div>
      </header>

      {/* Stats */}
      <section className="px-4 py-4 -mt-2">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: FileText, label: 'Applied', value: appliedCount, color: 'text-blue-500' },
            { icon: CheckCircle, label: 'Shortlisted', value: shortlistedCount, color: 'text-emerald-500' },
            { icon: Briefcase, label: 'Accepted', value: acceptedCount, color: 'text-purple-500' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-3 bg-card rounded-xl border border-border text-center"
            >
              <stat.icon className={`w-5 h-5 mx-auto mb-1 ${stat.color}`} />
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Resume Section */}
      <section className="px-4 py-2">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground text-sm">Resume</h3>
                <p className="text-xs text-muted-foreground">
                  {profile?.resume_url ? 'Uploaded' : 'Not uploaded yet'}
                </p>
              </div>
            </div>
            <label className="cursor-pointer">
              <Button variant="outline" size="sm" disabled={isUploading} asChild>
                <span>
                  <Upload className="w-4 h-4 mr-1" />
                  {isUploading ? 'Uploading...' : profile?.resume_url ? 'Update' : 'Upload'}
                </span>
              </Button>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleResumeUpload}
                disabled={isUploading}
              />
            </label>
          </div>
        </div>
      </section>

      {/* Browse Jobs CTA */}
      <section className="px-4 py-2">
        <Button 
          onClick={() => navigate('/jobs')} 
          className="w-full h-11 bg-coral-gradient shadow-coral"
        >
          <Briefcase className="w-4 h-4 mr-2" />
          Browse Jobs
        </Button>
      </section>

      {/* Applications */}
      <section className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-foreground">My Applications</h2>
          <span className="text-xs text-muted-foreground">{applications.length} total</span>
        </div>
        
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-card rounded-xl animate-pulse" />
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-xl border border-border">
            <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">No applications yet</h3>
            <p className="text-sm text-muted-foreground mb-4">Start applying to jobs to track your applications here</p>
            <Button onClick={() => navigate('/jobs')}>
              Browse Jobs
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card rounded-xl border border-border p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      {app.job?.company?.logo_url ? (
                        <img src={app.job.company.logo_url} alt="" className="w-full h-full rounded-lg object-cover" />
                      ) : (
                        <Building2 className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-medium text-foreground text-sm truncate">{app.job?.title}</h3>
                      <p className="text-xs text-muted-foreground">{app.job?.company?.name}</p>
                    </div>
                  </div>
                  {getStatusBadge(app.status)}
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {app.job?.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {format(new Date(app.created_at), 'MMM d')}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                  {getStatusIcon(app.status)}
                  <span className="text-xs text-muted-foreground">
                    {app.status === 'applied' && 'Your application is being reviewed'}
                    {app.status === 'shortlisted' && 'You have been shortlisted!'}
                    {app.status === 'rejected' && 'Application not successful'}
                    {app.status === 'accepted' && 'Congratulations! You are accepted'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
