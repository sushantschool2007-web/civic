import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CivicProvider, useCivic } from './context/CivicContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ReportIssuePage } from './pages/ReportIssuePage';
import { ExploreIssuesPage } from './pages/ExploreIssuesPage';
import { DashboardPage } from './pages/DashboardPage';
import { AuthPage } from './pages/AuthPage';
import { CivicMapPage } from './pages/CivicMapPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { IssueDetailModal } from './components/common/IssueDetailModal';

// Helper to scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

// Main App Inner layout with global modal support
const AppContent: React.FC = () => {
  const { selectedIssueForModal, setSelectedIssueForModal } = useCivic();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-teal-500 selection:text-white">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/report" element={<ReportIssuePage />} />
          <Route path="/issues" element={<ExploreIssuesPage />} />
          <Route path="/map" element={<CivicMapPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      {/* Global Issue Timeline Modal */}
      {selectedIssueForModal && (
        <IssueDetailModal
          issue={selectedIssueForModal}
          onClose={() => setSelectedIssueForModal(null)}
        />
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CivicProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </CivicProvider>
  );
};

export default App;
