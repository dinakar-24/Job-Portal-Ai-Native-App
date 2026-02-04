import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Home,
  Briefcase,
  Building2,
  Info,
  ChevronRight,
  User,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { InstallAppPopup } from '@/components/InstallAppPopup';
import { useAuth } from '@/contexts/AuthContext';

interface AppShellProps {
  children: React.ReactNode;
}

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/jobs', label: 'Find Jobs', icon: Briefcase },
  { href: '/employers', label: 'For Recruiters', icon: Building2 },
  { href: '/about', label: 'About', icon: Info },
];

export function AppShell({ children }: AppShellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { profile, signOut } = useAuth();

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const getDashboardLink = () => {
    if (!profile) return '/auth';
    return profile.user_type === 'recruiter' ? '/recruiter/dashboard' : '/seeker/dashboard';
  };

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Install App Popup */}
      <InstallAppPopup />

      {/* Top App Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-card/95 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between h-full px-4">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              className="p-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Menu className="w-5 h-5 text-foreground" />
            </motion.button>
            
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-coral-gradient rounded-xl flex items-center justify-center shadow-coral">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-display font-bold text-foreground">JobFlow</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {profile ? (
              <Button size="sm" className="bg-coral-gradient h-8 text-xs" asChild>
                <Link to={getDashboardLink()}>Dashboard</Link>
              </Button>
            ) : (
              <Button size="sm" className="bg-coral-gradient h-8 text-xs" asChild>
                <Link to="/auth">Sign In</Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-card z-[70] shadow-2xl flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                  <div className="w-10 h-10 bg-coral-gradient rounded-xl flex items-center justify-center shadow-coral">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-display font-bold text-foreground">JobFlow</span>
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl hover:bg-secondary transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* User Info */}
              {profile && (
                <div className="p-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">{profile.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{profile.user_type.replace('_', ' ')}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Links */}
              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-3">
                  Navigation
                </p>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-3 rounded-xl transition-all",
                      location.pathname === link.href
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-secondary"
                    )}
                  >
                    <link.icon className="w-5 h-5" />
                    <span className="font-medium">{link.label}</span>
                    <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
                  </Link>
                ))}

                {profile && (
                  <>
                    <div className="h-px bg-border my-4" />
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-3">
                      Account
                    </p>
                    <Link
                      to={getDashboardLink()}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-3 rounded-xl transition-all",
                        location.pathname.includes('dashboard')
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-secondary"
                      )}
                    >
                      <Briefcase className="w-5 h-5" />
                      <span className="font-medium">Dashboard</span>
                      <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-destructive hover:bg-destructive/10 w-full"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="font-medium">Sign Out</span>
                    </button>
                  </>
                )}
              </nav>

              {/* Bottom Actions */}
              <div className="p-4 border-t border-border">
                {profile ? (
                  <Button className="w-full bg-coral-gradient" asChild>
                    <Link to={getDashboardLink()} onClick={() => setIsOpen(false)}>
                      Go to Dashboard
                    </Link>
                  </Button>
                ) : (
                  <Button className="w-full bg-coral-gradient" asChild>
                    <Link to="/auth" onClick={() => setIsOpen(false)}>
                      Sign In / Sign Up
                    </Link>
                  </Button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-16">
        {children}
      </main>
    </div>
  );
}
