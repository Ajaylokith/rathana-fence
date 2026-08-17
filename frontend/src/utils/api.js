import apiClient from './apiClient';

// Authentication API
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  logout: () => apiClient.post('/auth/logout'),
  forgotPassword: (email) => apiClient.post('/auth/forgot-password', { email }),
  resetPassword: (data) => apiClient.post('/auth/reset-password', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

// Enquiry API
export const enquiryAPI = {
  createEnquiry: (data) => apiClient.post('/enquiries', data),
  getMyEnquiries: () => apiClient.get('/enquiries/my-enquiries'),
  getEnquiry: (id) => apiClient.get(`/enquiries/${id}`),
  getAllEnquiries: (params) => apiClient.get('/enquiries', { params }),
  approveEnquiry: (id) => apiClient.patch(`/enquiries/${id}/approve`),
  rejectEnquiry: (id, reason) =>
    apiClient.patch(`/enquiries/${id}/reject`, { rejectionReason: reason }),
  updateEnquiry: (id, data) => apiClient.patch(`/enquiries/${id}`, data),
  replyToEnquiry: (id, message) =>
    apiClient.post(`/enquiries/${id}/reply`, { message }),
};

// Project API
export const projectAPI = {
  createProject: (data) => apiClient.post('/projects', data),
  getMyProjects: () => apiClient.get('/projects/my-projects'),
  getProject: (id) => apiClient.get(`/projects/${id}`),
  getAllProjects: (params) => apiClient.get('/projects', { params }),
  updateProjectStatus: (id, status, notes) =>
    apiClient.patch(`/projects/${id}/status`, { status, notes }),
  updateProjectProgress: (id, progress) =>
    apiClient.patch(`/projects/${id}/progress`, { progress }),
};

// Quotation API
export const quotationAPI = {
  createQuotation: (data) => apiClient.post('/quotations', data),
  getQuotation: (id) => apiClient.get(`/quotations/${id}`),
  getProjectQuotation: (projectId) => apiClient.get(`/quotations/project/${projectId}`),
  sendQuotation: (id) => apiClient.post(`/quotations/${id}/send`),
  approveQuotation: (id) => apiClient.patch(`/quotations/${id}/approve`),
  rejectQuotation: (id, reason) =>
    apiClient.patch(`/quotations/${id}/reject`, { rejectionReason: reason }),
  updateQuotation: (id, data) => apiClient.patch(`/quotations/${id}`, data),
  replyToQuotation: (id, message) =>
    apiClient.post(`/quotations/${id}/reply`, { message }),
  getMyQuotations: () => apiClient.get('/quotations/my-quotations'),
  getAllQuotations: (params) => apiClient.get('/quotations', { params }),
};

// Site Inspection API
export const inspectionAPI = {
  scheduleSiteInspection: (data) => apiClient.post('/site-inspections', data),
  getProjectInspection: (projectId) => apiClient.get(`/site-inspections/project/${projectId}`),
  completeInspection: (id, data) =>
    apiClient.patch(`/site-inspections/${id}/complete`, data),
  uploadPhotos: (id, photos) =>
    apiClient.post(`/site-inspections/${id}/photos`, { photos }),
  getAllInspections: (params) => apiClient.get('/site-inspections', { params }),
};

// Inventory API
export const inventoryAPI = {
  addItem: (data) => apiClient.post('/inventory', data),
  getInventory: (params) => apiClient.get('/inventory', { params }),
  getItem: (id) => apiClient.get(`/inventory/${id}`),
  updateStock: (id, data) => apiClient.patch(`/inventory/${id}/stock`, data),
  getLowStockItems: () => apiClient.get('/inventory/low-stock'),
  updateItem: (id, data) => apiClient.patch(`/inventory/${id}`, data),
  deleteItem: (id) => apiClient.delete(`/inventory/${id}`),
  getStats: () => apiClient.get('/inventory/stats'),
};

// Invoice API
export const invoiceAPI = {
  createInvoice: (data) => apiClient.post('/invoices', data),
  getInvoice: (id) => apiClient.get(`/invoices/${id}`),
  getMyInvoices: () => apiClient.get('/invoices/my-invoices'),
  getAllInvoices: (params) => apiClient.get('/invoices', { params }),
  updateStatus: (id, status) => apiClient.patch(`/invoices/${id}/status`, { status }),
  recordPayment: (id, data) => apiClient.post(`/invoices/${id}/payment`, data),
};

// Gallery API
export const galleryAPI = {
  createGallery: (data) => apiClient.post('/gallery', data),
  uploadPhotos: (id, photos) => apiClient.post(`/gallery/${id}/photos`, { photos }),
  getProjectGallery: (projectId) => apiClient.get(`/gallery/project/${projectId}`),
  getPublicGallery: () => apiClient.get('/gallery/public'),
  getGallery: (id) => apiClient.get(`/gallery/${id}`),
  updateGallery: (id, data) => apiClient.patch(`/gallery/${id}`, data),
  deleteGallery: (id) => apiClient.delete(`/gallery/${id}`),
};

// Analytics API
export const analyticsAPI = {
  getDashboardStats: () => apiClient.get('/analytics/dashboard'),
  getAnalytics: (params) => apiClient.get('/analytics/analytics', { params }),
  getInventoryAnalytics: () => apiClient.get('/analytics/inventory'),
};

export default apiClient;
