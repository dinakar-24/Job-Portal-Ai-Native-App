import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, MapPin, IndianRupee, FileText, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];

export default function PostJob() {
  const navigate = useNavigate();
  const { company } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    jobType: 'Full-time',
    salaryMin: '',
    salaryMax: '',
  });
  const [requirements, setRequirements] = useState<string[]>(['']);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAddRequirement = () => {
    setRequirements([...requirements, '']);
  };

  const handleRemoveRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const handleRequirementChange = (index: number, value: string) => {
    const updated = [...requirements];
    updated[index] = value;
    setRequirements(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!company) {
      toast({ title: 'Error', description: 'Company not found', variant: 'destructive' });
      return;
    }

    if (!formData.title || !formData.description || !formData.location) {
      toast({ title: 'Error', description: 'Please fill in all required fields', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('jobs').insert({
        company_id: company.id,
        title: formData.title,
        description: formData.description,
        location: formData.location,
        job_type: formData.jobType,
        salary_min: formData.salaryMin ? parseInt(formData.salaryMin) : null,
        salary_max: formData.salaryMax ? parseInt(formData.salaryMax) : null,
        requirements: requirements.filter(r => r.trim()),
        status: 'active',
      });

      if (error) throw error;

      toast({ title: 'Success', description: 'Job posted successfully!' });
      navigate('/recruiter/dashboard');
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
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
          <h1 className="text-xl font-display font-bold text-white">Post a New Job</h1>
          <p className="text-white/70 text-sm">Fill in the details to create a job posting</p>
        </motion.div>
      </header>

      <form onSubmit={handleSubmit} className="px-4 py-4 space-y-4">
        <div className="bg-card rounded-xl border border-border p-4 space-y-4">
          <div>
            <Label htmlFor="title">Job Title *</Label>
            <div className="relative mt-1.5">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Senior React Developer"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="location">Location *</Label>
            <div className="relative mt-1.5">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Bengaluru, Remote"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="jobType">Job Type</Label>
            <Select value={formData.jobType} onValueChange={(v) => setFormData({ ...formData, jobType: v })}>
              <SelectTrigger className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {jobTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="salaryMin">Min Salary (₹/year)</Label>
              <div className="relative mt-1.5">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="salaryMin"
                  type="number"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                  placeholder="500000"
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="salaryMax">Max Salary (₹/year)</Label>
              <div className="relative mt-1.5">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="salaryMax"
                  type="number"
                  value={formData.salaryMax}
                  onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                  placeholder="1500000"
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="description">Job Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the role, responsibilities, and what you're looking for..."
              className="mt-1.5 min-h-[120px]"
            />
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <Label>Requirements</Label>
            <Button type="button" variant="ghost" size="sm" onClick={handleAddRequirement}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
          <div className="space-y-2">
            {requirements.map((req, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={req}
                    onChange={(e) => handleRequirementChange(index, e.target.value)}
                    placeholder="e.g., 3+ years of React experience"
                    className="pl-10"
                  />
                </div>
                {requirements.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveRequirement(index)}
                    className="p-2 hover:bg-secondary rounded-lg"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full h-11 bg-coral-gradient shadow-coral">
          {isSubmitting ? 'Posting...' : 'Post Job'}
        </Button>
      </form>
    </div>
  );
}
