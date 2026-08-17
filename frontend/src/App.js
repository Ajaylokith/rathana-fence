import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import { ThemeProvider } from './store/themeStore';
import ThemeToggle from './components/common/ThemeToggle';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import AdminDashboard from './pages/admin/Dashboard';
import CustomerDashboard from './pages/customer/Dashboard';
import ViewToggle from './components/common/ViewToggle';
import HomePage from './pages/public/HomePage';
import GalleryPage from './pages/public/GalleryPage';
import ContactPage from './pages/public/ContactPage';
import './styles/index.css';

function App() {
  const { isAuthenticated, getCurrentUser, user } = useAuthStore();
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      getCurrentUser()
        .catch(() => {
          localStorage.removeItem('accessToken');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [getCurrentUser]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
          <p className="mt-4 text-white">Loading...</p>
        </div>
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';
  const homePath = isAdmin ? '/admin' : '/customer';

  return (
    <ThemeProvider>
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            borderRadius: '6px',
            boxShadow: '0 18px 45px rgba(15, 23, 42, 0.18)',
          },
        }}
      />
      <Routes>
        {/* ── Default route → login page ── */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ── Always-public pages ── */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* ── Auth routes ── */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* ── Protected: Admin ── */}
        {isAuthenticated && isAdmin && (
          <>
            <Route path="/admin/*" element={<AdminDashboard />} />
            <Route path="/customer/*" element={<Navigate to="/admin" replace />} />
          </>
        )}

        {/* ── Protected: Customer ── */}
        {isAuthenticated && !isAdmin && (
          <>
            <Route path="/customer/*" element={<CustomerDashboard />} />
            <Route path="/admin/*" element={<Navigate to="/customer" replace />} />
          </>
        )}

        {/* ── Authenticated catch-all → go to dashboard ── */}
        {isAuthenticated && (
          <Route path="*" element={<Navigate to={homePath} replace />} />
        )}

        {/* ── Unauthenticated catch-all → login page ── */}
        {!isAuthenticated && (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </Router>
    {isAuthenticated && <ViewToggle />}
    {/* ── Global fixed dark/light mode toggle ── */}
    <ThemeToggle />
    </ThemeProvider>
  );
}

export default App;
