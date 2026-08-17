import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiMonitor, FiSmartphone } from 'react-icons/fi';

/**
 * Floating toggle that lets users switch between Desktop and Mobile view.
 * Rendered via a Portal to document.body so it stays OUTSIDE the #root
 * phone frame when mobile preview is active.
 */
export default function ViewToggle() {
  const [isMobile, setIsMobile] = useState(() => {
    return localStorage.getItem('viewMode') === 'mobile';
  });

  useEffect(() => {
    const root = document.getElementById('root');
    if (isMobile) {
      root.classList.add('mobile-preview-active');
      document.body.classList.add('mobile-preview-body');
      localStorage.setItem('viewMode', 'mobile');
    } else {
      root.classList.remove('mobile-preview-active');
      document.body.classList.remove('mobile-preview-body');
      localStorage.setItem('viewMode', 'desktop');
    }
    return () => {
      root.classList.remove('mobile-preview-active');
      document.body.classList.remove('mobile-preview-body');
    };
  }, [isMobile]);

  // Render the toggle button via portal to document.body
  // so it's always outside the #root phone container
  return createPortal(
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        borderRadius: '9999px',
        background: '#fff',
        padding: '4px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.05)',
      }}
    >
      <button
        onClick={() => setIsMobile(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          borderRadius: '9999px',
          padding: '8px 14px',
          fontSize: '12px',
          fontWeight: 600,
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.2s',
          background: !isMobile ? '#123524' : 'transparent',
          color: !isMobile ? '#fff' : '#64748b',
        }}
        title="Desktop view"
      >
        <FiMonitor style={{ width: '14px', height: '14px' }} />
        Desktop
      </button>
      <button
        onClick={() => setIsMobile(true)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          borderRadius: '9999px',
          padding: '8px 14px',
          fontSize: '12px',
          fontWeight: 600,
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.2s',
          background: isMobile ? '#123524' : 'transparent',
          color: isMobile ? '#fff' : '#64748b',
        }}
        title="Mobile view"
      >
        <FiSmartphone style={{ width: '14px', height: '14px' }} />
        Mobile
      </button>
    </div>,
    document.body
  );
}
