import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiEye, FiEyeOff, FiLock } from 'react-icons/fi';
import AuthShell from '../../components/common/AuthShell';
import { Button, TextInput } from '../../components/common/PageShell';
import { authAPI } from '../../utils/api';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const passwordsMatch =
    passwords.confirmPassword.length === 0 || passwords.newPassword === passwords.confirmPassword;

  const handleChange = (e) => {
    setPasswords((current) => ({ ...current, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      await authAPI.resetPassword({
        email: searchParams.get('email'),
        token: searchParams.get('token'),
        newPassword: passwords.newPassword,
      });
      toast.success('Password reset');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reset password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      title="Set new password"
      subtitle="Choose a fresh password for your account."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">New password</span>
          <span className="relative block">
            <FiLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="newPassword"
              value={passwords.newPassword}
              onChange={handleChange}
              placeholder="Enter new password"
              autoComplete="new-password"
              className="h-11 w-full rounded-md border border-slate-300 bg-white px-10 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
            </button>
          </span>
        </label>

        <TextInput
          label="Confirm password"
          type={showPassword ? 'text' : 'password'}
          name="confirmPassword"
          value={passwords.confirmPassword}
          onChange={handleChange}
          placeholder="Repeat new password"
          autoComplete="new-password"
          className={!passwordsMatch ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : ''}
          required
        />
        {!passwordsMatch && <p className="-mt-3 text-sm text-rose-600">Passwords do not match.</p>}

        <Button type="submit" className="w-full" disabled={isLoading || !passwordsMatch}>
          {isLoading ? 'Resetting password...' : 'Reset password'}
        </Button>
      </form>

      <Link
        to="/login"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
      >
        <FiArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>
    </AuthShell>
  );
}
