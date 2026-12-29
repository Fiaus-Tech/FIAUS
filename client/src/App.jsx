import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AdminLayout from './components/layout/AdminLayout';
// Non-critical chrome loads after first paint; the modal chunk loads on
// first open. Routes below are unchanged.
const StartProjectModal = lazy(() => import('./components/common/StartProjectModal'));
const FloatingWhatsApp = lazy(() => import('./components/common/FloatingWhatsApp'));
const AiAssistant = lazy(() => import('./components/common/AiAssistant'));

// Public Pages
import HomePage from './pages/HomePage';
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const AISolutionsPage = lazy(() => import('./pages/AISolutionsPage'));
const ProcessPage = lazy(() => import('./pages/ProcessPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const StartProjectPage = lazy(() => import('./pages/StartProjectPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PublicationsPage = lazy(() => import('./pages/PublicationsPage'));
const PosPage = lazy(() => import('./pages/PosPage'));
const TravelPage = lazy(() => import('./pages/TravelPage'));
const AiChatPage = lazy(() => import('./pages/AiChatPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Admin Pages
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminLeadsPage = lazy(() => import('./pages/admin/AdminLeadsPage'));
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage'));
const AdminServicesPage = lazy(() => import('./pages/admin/AdminServicesPage'));
const AdminMessagesPage = lazy(() => import('./pages/admin/AdminMessagesPage'));
const AdminCMSPage = lazy(() => import('./pages/admin/AdminCMSPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));

// Scroll Restoration
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Protected Route for Admin
function ProtectedAdminRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-navy-950">
        <div className="w-8 h-8 border-3 border-brand-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default function App() {
  const [startProjectOpen, setStartProjectOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  // Full-page chat owns the viewport: no footer or floating chrome over it.
  const isAiRoute = location.pathname === '/ai';

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200">
      <ScrollToTop />

      {/* Public Navbar (Hidden on Admin Routes) */}
      {!isAdminRoute && (
        <Navbar onOpenStartProject={() => setStartProjectOpen(true)} />
      )}

      {/* Routes Routing */}
      <div className="flex-1" id="main">
        <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full animate-spin" /></div>}>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={<HomePage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route
            path="/about"
            element={<AboutPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route
            path="/services"
            element={<ServicesPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route
            path="/projects"
            element={<ProjectsPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route
            path="/work/:slug"
            element={<CaseStudyPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route
            path="/ai-solutions"
            element={<AISolutionsPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route
            path="/process"
            element={<ProcessPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route
            path="/faq"
            element={<FAQPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route path="/publications" element={<PublicationsPage />} />
          <Route path="/pos" element={<PosPage onOpenStartProject={() => setStartProjectOpen(true)} />} />
          <Route path="/travel" element={<TravelPage onOpenStartProject={() => setStartProjectOpen(true)} />} />
          <Route path="/ai" element={<AiChatPage />} />
          <Route path="/start-a-project" element={<StartProjectPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/blog"
            element={<BlogPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route
            path="/blog/:slug"
            element={<BlogPostPage onOpenStartProject={() => setStartProjectOpen(true)} />}
          />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Admin Authentication */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Protected Admin Management */}
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminLayout />
              </ProtectedAdminRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="leads" element={<AdminLeadsPage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="messages" element={<AdminMessagesPage />} />
            <Route path="cms" element={<AdminCMSPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </div>

      {/* Public Footer (Hidden on Admin Routes) */}
      {!isAdminRoute && !isAiRoute && <Footer />}

      {/* Floating contact + assistant (public routes only, lazy) */}
      {!isAdminRoute && !isAiRoute && (
        <Suspense fallback={null}>
          <FloatingWhatsApp />
          <AiAssistant />
        </Suspense>
      )}

      {/* Global Start a Project Modal (chunk loads on first open) */}
      {startProjectOpen && (
        <Suspense fallback={null}>
          <StartProjectModal
            isOpen={startProjectOpen}
            onClose={() => setStartProjectOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
