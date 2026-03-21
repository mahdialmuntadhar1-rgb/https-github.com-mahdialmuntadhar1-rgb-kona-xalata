import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Browse } from './pages/Browse';
import { BusinessDetail } from './pages/BusinessDetail';
import { Search } from './pages/Search';
import { AdminLogin } from './pages/admin/Login';
import { AdminLayout } from './components/AdminLayout';
import { Dashboard } from './pages/admin/Dashboard';
import { BusinessManager } from './pages/admin/BusinessManager';
import { AgentsDashboard } from './pages/admin/AgentsDashboard';
import { DataQuality } from './pages/admin/DataQuality';
import { Settings } from './pages/admin/Settings';
import { ProtectedRoute } from './components/ProtectedRoute';
import './i18n/config';

export default function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#0F1629',
          color: '#F0EDE8',
          border: '1px solid #1E2D52',
        }
      }} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/browse" element={<Layout><Browse /></Layout>} />
        <Route path="/business/:id" element={<Layout><BusinessDetail /></Layout>} />
        <Route path="/search" element={<Layout><Search /></Layout>} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/businesses" element={<BusinessManager />} />
            <Route path="/admin/agents" element={<AgentsDashboard />} />
            <Route path="/admin/data-quality" element={<DataQuality />} />
            <Route path="/admin/settings" element={<Settings />} />
          </Route>
        </Route>

        {/* 404 Fallback */}
        <Route path="*" element={
          <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
            <h1 className="text-6xl font-bold gold-text-gradient">404</h1>
            <p className="text-text-muted">Page not found</p>
            <a href="/" className="text-gold hover:underline">Go Home</a>
          </div>
        } />
      </Routes>
    </Router>
  );
}
