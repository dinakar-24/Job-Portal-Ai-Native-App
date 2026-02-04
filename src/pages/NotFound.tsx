import { useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <AppShell>
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="text-6xl font-bold text-primary mb-4">404</div>
        <h1 className="text-xl font-display font-bold text-foreground mb-2">
          Page Not Found
        </h1>
        <p className="text-muted-foreground text-sm mb-6 max-w-xs">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Link>
          </Button>
          <Button className="bg-coral-gradient" asChild>
            <Link to="/jobs">
              <Search className="w-4 h-4 mr-2" />
              Browse Jobs
            </Link>
          </Button>
        </div>
      </div>
      <BottomNav />
    </AppShell>
  );
}
