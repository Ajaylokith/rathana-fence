import React, { useState, useRef, useEffect } from 'react';
import { FiGlobe, FiChevronDown } from 'react-icons/fi';
import { useTranslation } from '../../store/languageStore';
import { supportedLanguages } from '../../utils/i18n';

export default function LanguageSwitcher() {
  const { currentLanguage, setLanguage } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLang = supportedLanguages.find((l) => l.code === currentLanguage) || supportedLanguages[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex w-full items-center gap-2 rounded-md bg-white/10 px-3 py-2 text-sm font-medium text-emerald-50 transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
        aria-label="Select language"
        id="language-switcher-btn"
      >
        <FiGlobe className="h-4 w-4 text-emerald-300" />
        <span>{currentLang.flag}</span>
        <span className="truncate">{currentLang.nativeLabel}</span>
        <FiChevronDown className={`ml-auto h-3.5 w-3.5 text-emerald-200 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 z-50 mt-2 w-full min-w-[180px] origin-top-left rounded-lg border border-slate-200 bg-white py-1 shadow-lg ring-1 ring-black/5 animate-fade-in">
          {supportedLanguages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                setLanguage(lang.code);
                setIsOpen(false);
              }}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-sm transition hover:bg-emerald-50 ${
                currentLanguage === lang.code
                  ? 'bg-emerald-50 font-semibold text-emerald-800'
                  : 'text-slate-700'
              }`}
            >
              <span className="text-base">{lang.flag}</span>
              <span>{lang.nativeLabel}</span>
              {currentLanguage === lang.code && (
                <span className="ml-auto h-2 w-2 rounded-full bg-emerald-600" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
