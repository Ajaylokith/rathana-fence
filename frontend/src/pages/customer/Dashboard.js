import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import CustomerSidebar from '../../components/customer/Sidebar';
import MyProjectsPage from './pages/MyProjectsPage';
import CreateEnquiryPage from './pages/CreateEnquiryPage';
// MyEnquiriesPage removed — admin-only, not accessible to customers
import AIRecommendationPage from './pages/AIRecommendationPage';
import CostEstimatorPage from './pages/CostEstimatorPage';
import DashboardHomePage from './pages/DashboardHomePage';
import DashboardGalleryPage from './pages/DashboardGalleryPage';
import DashboardContactPage from './pages/DashboardContactPage';

export default function CustomerDashboard() {
  return (
    <div className="flex min-h-screen bg-[#f4f7f5]">
      <CustomerSidebar />
      <div className="min-w-0 flex-1">
        <Routes>
          {/* ── Dashboard landing ── */}
          <Route path="/"                  element={<MyProjectsPage />} />
          <Route path="/projects"          element={<MyProjectsPage />} />

          {/* ── Public pages inside dashboard ── */}
          <Route path="/home"              element={<DashboardHomePage />} />
          <Route path="/gallery"           element={<DashboardGalleryPage />} />
          <Route path="/contact"           element={<DashboardContactPage />} />

          {/* ── Customer tools ── */}
          {/* "New Enquiry" renamed to "Quotation" in the sidebar */}
          <Route path="/enquiry"           element={<CreateEnquiryPage />} />
          {/* /my-enquiries and /quotations are admin-only — redirect customers away */}
          <Route path="/my-enquiries"      element={<Navigate to="/customer" replace />} />
          <Route path="/quotations"        element={<Navigate to="/customer" replace />} />
          <Route path="/ai-recommendation" element={<AIRecommendationPage />} />
          <Route path="/cost-estimator"    element={<CostEstimatorPage />} />

          <Route path="*"                  element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}
