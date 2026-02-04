import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

// Public pages
import Index from "./pages/Index";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import Employers from "./pages/Employers";
import About from "./pages/About";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";

// Protected pages - Recruiter
import RecruiterDashboard from "./pages/recruiter/Dashboard";
import PostJob from "./pages/recruiter/PostJob";
import JobApplicants from "./pages/recruiter/JobApplicants";

// Protected pages - Seeker
import SeekerDashboard from "./pages/seeker/Dashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Index />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/employers" element={<Employers />} />
            <Route path="/recruiters" element={<Employers />} />
            <Route path="/about" element={<About />} />
            <Route path="/auth" element={<Auth />} />

            {/* Recruiter routes */}
            <Route
              path="/recruiter/dashboard"
              element={
                <ProtectedRoute requiredUserType="recruiter">
                  <RecruiterDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/post-job"
              element={
                <ProtectedRoute requiredUserType="recruiter">
                  <PostJob />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/job/:jobId/applicants"
              element={
                <ProtectedRoute requiredUserType="recruiter">
                  <JobApplicants />
                </ProtectedRoute>
              }
            />

            {/* Seeker routes */}
            <Route
              path="/seeker/dashboard"
              element={
                <ProtectedRoute requiredUserType="job_seeker">
                  <SeekerDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
