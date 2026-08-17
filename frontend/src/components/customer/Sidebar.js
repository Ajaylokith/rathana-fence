import React from 'react';
import {
  FiClipboard,
  FiFileText,
  FiHome,
  FiImage,
  FiMail,
  FiSend,
  FiZap,
} from 'react-icons/fi';
import AppSidebar from '../common/AppSidebar';
import { useTranslation } from '../../store/languageStore';

export default function CustomerSidebar() {
  const { t } = useTranslation();

  const menuItems = [
    // ── Public pages (inside dashboard)
    { icon: FiHome,      label: 'Home',               path: '/customer/home',             end: true },
    { icon: FiImage,     label: 'Gallery',            path: '/customer/gallery' },
    { icon: FiMail,      label: 'Contact Us',         path: '/customer/contact' },
    // ── Customer tools  (mobileBar:true → appear in the mobile bottom bar)
    { icon: FiClipboard, label: t('myProjects'),      path: '/customer',      end: true,  mobileBar: true },
    { icon: FiSend,      label: 'Quotation',          path: '/customer/enquiry',          mobileBar: true },
    // My Enquiries is admin-only
    { icon: FiZap,       label: t('aiRecommendations'), path: '/customer/ai-recommendation', mobileBar: true },
    { icon: FiFileText,  label: t('costEstimator'),   path: '/customer/cost-estimator',   mobileBar: true },
  ];

  return (
    <AppSidebar
      title={t('appName')}
      subtitle={t('customerPortal')}
      menuItems={menuItems}
    />
  );
}
