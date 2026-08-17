import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiChevronLeft,
  FiChevronRight,
  FiLogOut,
  FiMoreHorizontal,
} from 'react-icons/fi';
import { useAuthStore } from '../../store/authStore';
import { useTranslation } from '../../store/languageStore';
import LanguageSwitcher from './LanguageSwitcher';

/**
 * AppSidebar
 * Mobile : fixed top bar (logo only) + fixed bottom tab bar. No sidebar, no hamburger, no toggle.
 * Desktop: collapsible left sidebar (hidden on mobile).
 *
 * Each menuItem may have `mobileBar: true` → appears in the mobile bottom tab bar (up to 4 shown).
 * If no items are flagged, the first 4 items are used as bottom bar items.
 */
export default function AppSidebar({ title, subtitle, menuItems }) {
  const navigate = useNavigate();
  const { logout, user } = useAuthStore();
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : '';

  // Mobile bottom-bar items — prefer mobileBar:true flagged items, else first 4
  const flagged = menuItems.filter((item) => item.mobileBar);
  const bottomBarItems = flagged.length > 0 ? flagged.slice(0, 4) : menuItems.slice(0, 4);

  /* ─── Desktop sidebar panel ─────────────────────────────── */
  const sidebar = (
    <aside
      className={`flex h-full flex-col bg-[#123524] text-white shadow-xl transition-all duration-300 md:sticky md:top-0 md:h-screen ${
        isCollapsed ? 'md:w-20' : 'md:w-72'
      } w-72`}
    >
      {/* Brand */}
      <div className="flex min-h-[64px] items-center gap-3 border-b border-white/10 px-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-sm font-black text-emerald-900">
          RF
        </div>
        {!isCollapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-tight">{title}</p>
            <p className="truncate text-xs text-emerald-100/70">{subtitle}</p>
          </div>
        )}
        {/* Collapse toggle */}
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsCollapsed((v) => !v)}
            className="hidden h-9 w-9 items-center justify-center rounded-md text-emerald-50 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 md:inline-flex"
            aria-label={isCollapsed ? 'Expand navigation' : 'Collapse navigation'}
          >
            {isCollapsed ? <FiChevronRight className="h-4 w-4" /> : <FiChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Language switcher */}
      {!isCollapsed && (
        <div className="border-b border-white/10 px-3 py-2">
          <LanguageSwitcher />
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `group flex min-h-[44px] items-center gap-3 rounded-md px-3 text-sm font-semibold transition ${
                isCollapsed ? 'md:justify-center' : ''
              } ${
                isActive
                  ? 'bg-white text-emerald-950 shadow-sm'
                  : 'text-emerald-50/80 hover:bg-white/10 hover:text-white'
              }`
            }
            title={item.label}
          >
            <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!isCollapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User info + logout */}
      <div className="border-t border-white/10 p-3">
        {!isCollapsed && (
          <div className="mb-3 rounded-md bg-white/10 px-3 py-3">
            <p className="truncate text-sm font-semibold">{userName || 'Rathna Fence'}</p>
            {user?.phone ? (
              <>
                <p className="truncate text-xs font-medium text-emerald-200">📞 {user.phone}</p>
                {user.email && <p className="truncate text-[11px] text-emerald-100/60 mt-0.5">{user.email}</p>}
              </>
            ) : (
              <p className="truncate text-xs text-emerald-100/70">{user?.email || 'Signed in'}</p>
            )}
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className={`flex min-h-[44px] w-full items-center gap-3 rounded-md px-3 text-sm font-semibold text-emerald-50/80 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40 ${
            isCollapsed ? 'md:justify-center' : ''
          }`}
          title={t('logout')}
        >
          <FiLogOut className="h-5 w-5 shrink-0" />
          {!isCollapsed && <span>{t('logout')}</span>}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* ════════════════════════════════════════════════
          MOBILE TOP BAR — logo + app name only
          h-16 = 64px   (PageShell pt-20 clears this)
      ════════════════════════════════════════════════ */}
      <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center bg-[#123524] px-4 shadow-lg md:hidden">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-black text-emerald-900">
          RF
        </div>
        <div className="ml-3 min-w-0">
          <p className="truncate text-sm font-bold text-white leading-tight">{title}</p>
          <p className="truncate text-[11px] text-emerald-100/60 leading-tight">{subtitle}</p>
        </div>
      </header>

      {/* ════════════════════════════════════════════════
          MOBILE BOTTOM TAB BAR — fixed, hidden on md+
      ════════════════════════════════════════════════ */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch justify-around bg-[#123524] shadow-[0_-2px_12px_rgba(0,0,0,0.2)] md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        aria-label="Bottom navigation"
      >
        {bottomBarItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold transition-colors ${
                isActive ? 'bg-white/15 text-white' : 'text-emerald-100/60 hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5" aria-hidden="true" />
            <span className="truncate max-w-[60px] text-center leading-tight">{item.label}</span>
          </NavLink>
        ))}
        {/* More — shows all remaining menu items as a simple list when tapped */}
        <MobileMoreMenu menuItems={menuItems} bottomBarItems={bottomBarItems} onLogout={handleLogout} logoutLabel={t('logout')} />
      </nav>

      {/* ════════════════════════════════════════════════
          DESKTOP SIDEBAR — hidden on mobile, visible md+
      ════════════════════════════════════════════════ */}
      <div className="hidden md:block">{sidebar}</div>
    </>
  );
}

/* ─── "More" sheet for remaining nav items on mobile ─── */
function MobileMoreMenu({ menuItems, bottomBarItems, onLogout, logoutLabel }) {
  const [open, setOpen] = useState(false);
  const bottomPaths = new Set(bottomBarItems.map((i) => i.path));
  const extraItems = menuItems.filter((i) => !bottomPaths.has(i.path));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold text-emerald-100/60 transition-colors hover:text-white"
        aria-label="More options"
      >
        <FiMoreHorizontal className="h-5 w-5" aria-hidden="true" />
        <span className="leading-tight">More</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end md:hidden" onClick={() => setOpen(false)}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-slate-950/50" />
          {/* Sheet */}
          <div
            className="relative w-full rounded-t-2xl bg-white pb-8 pt-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle */}
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-300" />
            <p className="mb-2 px-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              More pages
            </p>
            <nav className="px-3">
              {extraItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  <item.icon className="h-5 w-5 shrink-0 text-emerald-700" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
            {/* Logout */}
            <div className="mt-3 border-t border-slate-100 px-3 pt-3">
              <button
                type="button"
                onClick={() => { setOpen(false); onLogout(); }}
                className="flex min-h-[48px] w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                <FiLogOut className="h-5 w-5 shrink-0" />
                <span>{logoutLabel}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
