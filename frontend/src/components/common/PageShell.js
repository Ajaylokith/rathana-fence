import React from 'react';

export function PageShell({ children }) {
  return (
    <main className="min-h-screen bg-[#f4f7f5] text-slate-900">
      {/* Spacer that matches the fixed mobile top bar height (h-16 = 64px).
          Hidden on md+ because the top bar doesn't exist on desktop. */}
      <div className="h-16 md:hidden" aria-hidden="true" />

      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 md:py-8 lg:px-8">
        {children}
      </div>

      {/* Spacer that clears the fixed mobile bottom tab bar (~64px).
          Hidden on md+ because the bottom bar doesn't exist on desktop. */}
      <div className="h-20 md:hidden" aria-hidden="true" />
    </main>
  );
}

export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="mb-5 flex flex-col gap-4 border-b border-slate-200 pb-4 lg:flex-row lg:items-end lg:justify-between lg:pb-5 lg:mb-6">
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700">
            {eyebrow}
          </p>
        )}
        <h1 className="text-xl font-bold text-slate-950 sm:text-2xl lg:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 text-sm leading-6 text-slate-500">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Button({ children, icon: Icon, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-emerald-700 text-white hover:bg-emerald-800 focus:ring-emerald-600',
    secondary: 'bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50 focus:ring-emerald-600',
    subtle: 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 focus:ring-emerald-600',
    danger: 'bg-rose-50 text-rose-700 hover:bg-rose-100 focus:ring-rose-500',
  };

  return (
    <button
      className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold shadow-sm transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function Section({ title, description, actions, children, className = '' }) {
  return (
    <section className={`rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}>
      {(title || description || actions) && (
        <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
          <div>
            {title && <h2 className="text-base font-semibold text-slate-950">{title}</h2>}
            {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export function StatCard({ label, value, hint, icon: Icon, tone = 'emerald' }) {
  const tones = {
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    amber:   'bg-amber-50 text-amber-700 ring-amber-100',
    sky:     'bg-sky-50 text-sky-700 ring-sky-100',
    slate:   'bg-slate-100 text-slate-700 ring-slate-200',
    rose:    'bg-rose-50 text-rose-700 ring-rose-100',
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">{value}</p>
        </div>
        {Icon && (
          <span className={`rounded-lg p-2.5 ring-1 sm:p-3 ${tones[tone]}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
      {hint && <p className="mt-3 text-xs text-slate-500 sm:text-sm">{hint}</p>}
    </div>
  );
}

export function StatusBadge({ children, tone = 'slate' }) {
  const tones = {
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    amber: 'bg-amber-50 text-amber-700 ring-amber-200',
    sky: 'bg-sky-50 text-sky-700 ring-sky-200',
    rose: 'bg-rose-50 text-rose-700 ring-rose-200',
    slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  };

  return (
    <span className={`inline-flex items-center rounded px-2 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
      {Icon && (
        <span className="mb-4 rounded-md bg-white p-3 text-emerald-700 shadow-sm ring-1 ring-slate-200">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      )}
      <h3 className="text-base font-semibold text-slate-950">{title}</h3>
      {description && <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ActionTile({ icon: Icon, title, description, action }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-4">
        {Icon && (
          <span className="rounded-md bg-emerald-50 p-3 text-emerald-700 ring-1 ring-emerald-100">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-950">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
          {action && <div className="mt-4">{action}</div>}
        </div>
      </div>
    </div>
  );
}

export function TextInput({ label, icon: Icon, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>}
      <span className="relative block">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        )}
        <input
          className={`h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 ${
            Icon ? 'pl-10' : ''
          } ${className}`}
          {...props}
        />
      </span>
    </label>
  );
}

export function SelectInput({ label, children, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>}
      <select
        className={`h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function TextArea({ label, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>}
      <textarea
        className={`min-h-[112px] w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 ${className}`}
        {...props}
      />
    </label>
  );
}
