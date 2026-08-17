import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiEye, FiEyeOff, FiLock, FiMail, FiShield, FiUser } from 'react-icons/fi';
import AuthShell from '../../components/common/AuthShell';
import { Button, TextInput } from '../../components/common/PageShell';
import { useAuthStore } from '../../store/authStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isAdminMode = searchParams.get('mode') === 'admin';

  const { login, isLoading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData((current) => ({ ...current, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(formData.email.trim(), formData.password);
      const role = response.user.role;

      // If attempting admin login but got customer account — block it
      if (isAdminMode && role !== 'admin') {
        toast.error('This account does not have admin access.');
        useAuthStore.getState().logout();
        return;
      }

      toast.success('Welcome back');
      navigate(role === 'admin' ? '/admin' : '/customer');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <AuthShell
      title={isAdminMode ? 'Admin Portal Login' : 'Sign In'}
      subtitle={
        isAdminMode
          ? 'Restricted access — authorised admin staff only.'
          : 'Sign in to your Rathna Fence customer account.'
      }
    >
      {/* Admin mode badge */}
      {isAdminMode && (
        <div className="mb-5 flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-800">
          <FiShield className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>Admin portal.</strong> This login is for authorised Rathna Fence staff only.
            Customers should use the{' '}
            <Link to="/login" className="underline font-semibold hover:text-amber-900">
              customer login
            </Link>.
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <TextInput
          label="Email address"
          icon={FiMail}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder={isAdminMode ? 'admin@rathnafence.com' : 'you@example.com'}
          autoComplete="email"
          required
        />

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
          <span className="relative block">
            <FiLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="h-11 w-full rounded-md border border-slate-300 bg-white px-10 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
            </button>
          </span>
        </label>

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading
            ? 'Signing in…'
            : isAdminMode
            ? 'Sign in to Admin Portal'
            : 'Sign in'}
        </Button>
      </form>

      {/* Toggle between admin / customer mode */}
      <div className="mt-5 border-t border-slate-100 pt-5">
        {isAdminMode ? (
          <p className="text-center text-sm text-slate-500">
            Not an admin?{' '}
            <Link to="/login" className="font-semibold text-emerald-700 hover:text-emerald-900">
              <FiUser className="inline h-3.5 w-3.5 mr-1" />Customer login
            </Link>
          </p>
        ) : (
          <>
            <p className="text-center text-sm text-slate-500">
              Are you a staff member?{' '}
              <Link to="/login?mode=admin" className="font-semibold text-emerald-700 hover:text-emerald-900">
                <FiShield className="inline h-3.5 w-3.5 mr-1" />Admin portal
              </Link>
            </p>
            <p className="mt-4 text-center text-sm text-slate-600">
              New to Rathna Fence?{' '}
              <Link to="/register" className="font-semibold text-emerald-700 hover:text-emerald-900">
                Create an account
              </Link>
            </p>
          </>
        )}
      </div>
    </AuthShell>
  );
}
