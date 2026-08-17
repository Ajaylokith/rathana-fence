import { create } from 'zustand';
import { useCallback } from 'react';
import { getTranslation } from '../utils/i18n';

export const useLanguageStore = create((set, get) => ({
  currentLanguage: localStorage.getItem('appLanguage') || 'en',

  setLanguage: (lang) => {
    localStorage.setItem('appLanguage', lang);
    set({ currentLanguage: lang });
  },
}));

/**
 * Custom hook that returns a translation function `t` which re-renders
 * the component whenever the current language changes.
 * Use: const { t, currentLanguage, setLanguage } = useTranslation();
 */
export function useTranslation() {
  const currentLanguage = useLanguageStore((s) => s.currentLanguage);
  const setLanguage = useLanguageStore((s) => s.setLanguage);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const t = useCallback(
    (key) => getTranslation(currentLanguage, key),
    [currentLanguage]
  );

  return { t, currentLanguage, setLanguage };
}
