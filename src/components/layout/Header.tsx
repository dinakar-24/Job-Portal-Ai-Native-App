import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Briefcase, User, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/jobs', label: 'Find Jobs' },
  { href: '/employers', label: 'For Employers' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { profile } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getDashboardLink = () => {
    if (!profile) return '/auth';
    return profile.user_type === 'recruiter' ? '/recruiter/dashboard' : '/seeker/dashboard';
  };

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled 
          ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-sm" 
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="w-11 h-11 bg-coral-gradient rounded-xl flex items-center justify-center shadow-coral transition-all group-hover:shadow-lg">
                <Briefcase className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-slate-dark rounded-full" />
            </motion.div>
            <span className="text-xl font-display font-bold text-foreground">
              JobFlow
            </span>
          </Link>

          {/* Desktop Navigation - Filter Style */}
          <div className="hidden md:flex items-center">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center bg-secondary/80 backdrop-blur-sm rounded-full p-1.5 border border-border/50"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="relative px-5 py-2.5"
                >
                  {location.pathname === link.href && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-background rounded-full shadow-sm"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className={cn(
                    "relative z-10 text-sm font-medium transition-colors",
                    location.pathname === link.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}>
                    {link.label}
                  </span>
                </Link>
              ))}
            </motion.div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {profile ? (
              <Button 
                size="sm" 
                className="bg-coral-gradient hover:opacity-90 shadow-coral"
                asChild
              >
                <Link to={getDashboardLink()}>
                  {profile.user_type === 'recruiter' ? (
                    <>
                      <Building2 className="w-4 h-4 mr-2" />
                      Dashboard
                    </>
                  ) : (
                    <>
                      <User className="w-4 h-4 mr-2" />
                      My Dashboard
                    </>
                  )}
                </Link>
              </Button>
            ) : (
              <Button 
                size="sm" 
                className="bg-coral-gradient hover:opacity-90 shadow-coral"
                asChild
              >
                <Link to="/auth">Get Started</Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 bg-secondary/80 rounded-xl border border-border/50"
          >
            {isOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
          </motion.button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-6 space-y-2 border-t border-border">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "block py-3 px-4 rounded-xl text-lg font-medium transition-all",
                        location.pathname === link.href
                          ? "bg-secondary text-primary"
                          : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                
                <div className="pt-4 mt-4 border-t border-border">
                  <Button className="w-full bg-coral-gradient" asChild>
                    <Link to={profile ? getDashboardLink() : '/auth'} onClick={() => setIsOpen(false)}>
                      {profile ? 'Go to Dashboard' : 'Get Started'}
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
