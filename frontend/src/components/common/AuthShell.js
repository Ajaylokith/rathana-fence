import React from 'react';
import { Link } from 'react-router-dom';

/**
 * AuthShell — redesigned to match the inner dashboard page style
 * (same white card + green header bar look as My Enquiries / Cost Estimator).
 * The old two-column split panel has been removed.
 */
export default function AuthShell({ title, subtitle, children }) {
  return (
    <main className="min-h-screen bg-[#f4f7f5] flex flex-col items-center justify-center px-4 py-10">

      {/* ── Logo / Brand header ── */}
      <div className="mb-6 flex items-center gap-3">
        <Link to="/home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#123524] text-sm font-black text-white shadow-md">
            RF
          </div>
          <div>
            <p className="text-base font-bold text-slate-900 leading-tight">Rathna Fence</p>
            <p className="text-xs text-slate-500">Management System</p>
          </div>
        </Link>
      </div>

      {/* ── Card — matches the Section component style ── */}
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">

        {/* Green top header bar — same as Section title bars in the dashboard */}
        <div className="border-b border-slate-200 bg-[#123524] px-6 py-4">
          <h1 className="text-lg font-bold text-white">{title}</h1>
          {subtitle && (
            <p className="mt-0.5 text-sm text-emerald-100/80">{subtitle}</p>
          )}
        </div>

        {/* Form body */}
        <div className="px-6 py-6">
          {children}
        </div>
      </div>

      {/* ── Back to public site link ── */}
      <p className="mt-5 text-xs text-slate-400">
        <Link to="/home" className="hover:text-emerald-700 transition-colors font-medium">
          ← Back to Rathna Fence website
        </Link>
      </p>
    </main>
  );
}
