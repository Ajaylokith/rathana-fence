import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../../components/admin/Sidebar';
import AdminDashboardPage from './pages/DashboardPage';
import CustomerManagementPage from './pages/CustomerManagementPage';
import EnquiryManagementPage from './pages/EnquiryManagementPage';
import ProjectManagementPage from './pages/ProjectManagementPage';


import CostSettingsPage from './pages/CostSettingsPage';
// Shared dashboard-style public pages
import DashboardHomePage from '../customer/pages/DashboardHomePage';
import DashboardGalleryPage from '../customer/pages/DashboardGalleryPage';
import DashboardContactPage from '../customer/pages/DashboardContactPage';

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-[#f4f7f5]">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Routes>
          {/* ── Admin dashboard ── */}
          <Route path="/"              element={<AdminDashboardPage />} />
          <Route path="/customers"     element={<CustomerManagementPage />} />
          <Route path="/enquiries"     element={<EnquiryManagementPage />} />
          <Route path="/projects"      element={<ProjectManagementPage />} />


          <Route path="/cost-settings" element={<CostSettingsPage />} />

          {/* ── Public pages inside admin dashboard ── */}
          <Route path="/home"          element={<DashboardHomePage />} />
          <Route path="/gallery"       element={<DashboardGalleryPage />} />
          <Route path="/contact"       element={<DashboardContactPage />} />

          <Route path="*"              element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}
