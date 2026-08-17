import React from 'react';
import {
  FiClipboard,
  FiFileText,
  FiHome,
  FiImage,
  FiMail,
  FiSettings,
  FiUsers,
} from 'react-icons/fi';
import AppSidebar from '../common/AppSidebar';
import { useTranslation } from '../../store/languageStore';

export default function Sidebar() {
  const { t } = useTranslation();

  const menuItems = [
    // ── Public pages inside dashboard
    { icon: FiHome,      label: 'Home',              path: '/admin/home',          end: true },
    { icon: FiImage,     label: 'Gallery',           path: '/admin/gallery' },
    { icon: FiMail,      label: 'Contact Us',        path: '/admin/contact' },
    // ── Admin tools
    { icon: FiClipboard, label: t('adminDashboard'), path: '/admin',               end: true },
    { icon: FiUsers,     label: t('customers'),      path: '/admin/customers' },
    { icon: FiFileText,  label: t('enquiries'),      path: '/admin/enquiries' },
    { icon: FiClipboard, label: t('projects'),       path: '/admin/projects' },
    { icon: FiSettings,  label: 'Cost Settings',     path: '/admin/cost-settings' },
  ];

  return (
    <AppSidebar
      title={t('appName')}
      subtitle={t('adminConsole')}
      menuItems={menuItems}
    />
  );
}
