import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { LayoutDashboard, List, FileText } from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { JobProvider, useJobContext } from './context/JobContext';
import MainLayout from './features/layout/MainLayout';
import DashboardPage from './pages/DashboardPage';
import JobListPage from './pages/JobListPage';
import SuggestionsPage from './pages/SuggestionsPage';
import ErrorBoundary from './shared/ui/ErrorBoundary';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, route: '/' },
  { id: 'jobs', label: 'All Jobs', icon: List, route: '/jobs' },
  { id: 'suggestions', label: 'Suggestions', icon: FileText, route: '/suggestions' },
];

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const AppContent = () => {
  const { refetchJobs } = useJobContext();

  return (
    <MainLayout menuItems={menuItems} onImportSuccess={refetchJobs}>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/jobs" element={<JobListPage />} />
        <Route path="/suggestions" element={<SuggestionsPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </MainLayout>
  );
};

function App() {
  return (
    <Router>
      <QueryClientProvider client={queryClient}>
        <JobProvider>
          <ErrorBoundary>
            <Toaster position="top-right" />
            <AppContent />
          </ErrorBoundary>
        </JobProvider>
      </QueryClientProvider>
    </Router>
  );
}

export default App;
