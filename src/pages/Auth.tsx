import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, User, Building2, ArrowLeft, Mail, Lock, Eye, EyeOff, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const emailSchema = z.string().email('Invalid email address');
const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');

type AuthMode = 'choice' | 'seeker-signin' | 'seeker-signup' | 'recruiter-signin' | 'recruiter-signup';

export default function Auth() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { signUp, signIn, profile, loading } = useAuth();
  const { toast } = useToast();

  const [mode, setMode] = useState<AuthMode>('choice');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  // Errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
    const type = searchParams.get('type');
    if (type === 'seeker') setMode('seeker-signin');
    else if (type === 'recruiter') setMode('recruiter-signin');
  }, [searchParams]);

  useEffect(() => {
    if (!loading && profile) {
      if (profile.user_type === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else {
        navigate('/seeker/dashboard');
      }
    }
  }, [profile, loading, navigate]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    const emailResult = emailSchema.safeParse(email);
    if (!emailResult.success) {
      newErrors.email = emailResult.error.errors[0].message;
    }

    const passwordResult = passwordSchema.safeParse(password);
    if (!passwordResult.success) {
      newErrors.password = passwordResult.error.errors[0].message;
    }

    if (mode.includes('signup')) {
      if (!name.trim()) {
        newErrors.name = 'Name is required';
      }
      if (mode === 'recruiter-signup' && !companyName.trim()) {
        newErrors.companyName = 'Company name is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      if (mode.includes('signup')) {
        const userType = mode.includes('recruiter') ? 'recruiter' : 'job_seeker';
        const companyData = userType === 'recruiter' ? { name: companyName, website: companyWebsite } : undefined;
        
        const { error } = await signUp(email, password, userType, name, companyData);
        
        if (error) {
          if (error.message.includes('already registered')) {
            toast({
              title: 'Account exists',
              description: 'This email is already registered. Please sign in instead.',
              variant: 'destructive',
            });
          } else {
            throw error;
          }
          return;
        }

        toast({
          title: 'Account created!',
          description: 'Welcome to JobFlow. You are now signed in.',
        });
      } else {
        const { error } = await signIn(email, password);
        if (error) {
          toast({
            title: 'Sign in failed',
            description: 'Invalid email or password. Please try again.',
            variant: 'destructive',
          });
          return;
        }
        toast({
          title: 'Welcome back!',
          description: 'You have successfully signed in.',
        });
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setCompanyName('');
    setCompanyWebsite('');
    setErrors({});
  };

  const renderChoice = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-coral-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-coral">
          <Briefcase className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-display font-bold text-foreground">Welcome to JobFlow</h1>
        <p className="text-muted-foreground mt-2">Choose how you want to continue</p>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => { resetForm(); setMode('seeker-signin'); }}
          className="w-full p-4 bg-card rounded-xl border border-border hover:border-primary/50 transition-all flex items-center gap-4 group"
        >
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-foreground">I'm a Job Seeker</p>
            <p className="text-sm text-muted-foreground">Find your dream job</p>
          </div>
        </button>

        <button
          onClick={() => { resetForm(); setMode('recruiter-signin'); }}
          className="w-full p-4 bg-card rounded-xl border border-border hover:border-primary/50 transition-all flex items-center gap-4 group"
        >
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Building2 className="w-6 h-6 text-primary" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-foreground">I'm a Recruiter</p>
            <p className="text-sm text-muted-foreground">Post jobs and hire talent</p>
          </div>
        </button>
      </div>
    </motion.div>
  );

  const renderForm = () => {
    const isSignup = mode.includes('signup');
    const isRecruiter = mode.includes('recruiter');
    const title = isSignup 
      ? isRecruiter ? 'Create Recruiter Account' : 'Create Job Seeker Account'
      : isRecruiter ? 'Recruiter Sign In' : 'Job Seeker Sign In';

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <button
          onClick={() => setMode('choice')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="text-center">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3 ${isRecruiter ? 'bg-primary/10' : 'bg-coral-gradient shadow-coral'}`}>
            {isRecruiter ? <Building2 className="w-7 h-7 text-primary" /> : <User className="w-7 h-7 text-white" />}
          </div>
          <h1 className="text-xl font-display font-bold text-foreground">{title}</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <div>
              <Label htmlFor="name">Full Name</Label>
              <div className="relative mt-1.5">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="pl-10"
                />
              </div>
              {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
            </div>
          )}

          <div>
            <Label htmlFor="email">Email</Label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="pl-10"
              />
            </div>
            {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-destructive text-xs mt-1">{errors.password}</p>}
          </div>

          {isSignup && isRecruiter && (
            <>
              <div>
                <Label htmlFor="companyName">Company Name</Label>
                <div className="relative mt-1.5">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="companyName"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Acme Inc"
                    className="pl-10"
                  />
                </div>
                {errors.companyName && <p className="text-destructive text-xs mt-1">{errors.companyName}</p>}
              </div>

              <div>
                <Label htmlFor="companyWebsite">Company Website (Optional)</Label>
                <div className="relative mt-1.5">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="companyWebsite"
                    type="url"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    placeholder="https://example.com"
                    className="pl-10"
                  />
                </div>
              </div>
            </>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 bg-coral-gradient shadow-coral"
          >
            {isSubmitting ? 'Please wait...' : isSignup ? 'Create Account' : 'Sign In'}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <button
            onClick={() => {
              resetForm();
              setMode(isSignup 
                ? (isRecruiter ? 'recruiter-signin' : 'seeker-signin')
                : (isRecruiter ? 'recruiter-signup' : 'seeker-signup')
              );
            }}
            className="text-primary font-medium hover:underline"
          >
            {isSignup ? 'Sign In' : 'Sign Up'}
          </button>
        </p>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-hero-gradient pt-4 pb-8 px-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Home
        </button>
      </div>

      <div className="px-4 -mt-4">
        <div className="bg-card rounded-2xl border border-border p-6 shadow-lg">
          <AnimatePresence mode="wait">
            {mode === 'choice' ? renderChoice() : renderForm()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
