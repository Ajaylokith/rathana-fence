import { create } from 'zustand';
import { enquiryAPI } from '../utils/api';

export const useEnquiryStore = create((set, get) => ({
  enquiries: [],
  myEnquiries: [],
  currentEnquiry: null,
  isLoading: false,
  error: null,

  fetchAllEnquiries: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await enquiryAPI.getAllEnquiries(params);
      // API returns { enquiries, pagination }
      const enqList = response.data.enquiries || response.data.data || [];
      set({ enquiries: enqList, isLoading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to fetch enquiries';
      set({ error: errorMsg, isLoading: false });
    }
  },

  fetchMyEnquiries: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await enquiryAPI.getMyEnquiries();
      set({ myEnquiries: response.data.data || response.data, isLoading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to fetch your enquiries';
      set({ error: errorMsg, isLoading: false });
    }
  },

  fetchEnquiry: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await enquiryAPI.getEnquiry(id);
      set({ currentEnquiry: response.data.data || response.data, isLoading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to fetch enquiry details';
      set({ error: errorMsg, isLoading: false });
    }
  },

  createEnquiry: async (enquiryData) => {
    set({ isLoading: true, error: null });
    try {
      // If enquiryData is FormData (because of image upload), Axios handles it automatically
      const response = await enquiryAPI.createEnquiry(enquiryData);
      const newEnquiry = response.data.data || response.data.enquiry || response.data;
      set((state) => ({
        myEnquiries: [newEnquiry, ...state.myEnquiries],
        enquiries: [newEnquiry, ...state.enquiries],
        isLoading: false,
      }));
      // Return the full response so the caller can access emailStatus
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to create enquiry';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  approveEnquiry: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await enquiryAPI.approveEnquiry(id);
      const updatedEnquiry = response.data.data || response.data;
      set((state) => ({
        enquiries: state.enquiries.map((e) => (e._id === id ? updatedEnquiry : e)),
        currentEnquiry: state.currentEnquiry?._id === id ? updatedEnquiry : state.currentEnquiry,
        isLoading: false,
      }));
      return updatedEnquiry;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to approve enquiry';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  rejectEnquiry: async (id, reason) => {
    set({ isLoading: true, error: null });
    try {
      const response = await enquiryAPI.rejectEnquiry(id, reason);
      const updatedEnquiry = response.data.data || response.data;
      set((state) => ({
        enquiries: state.enquiries.map((e) => (e._id === id ? updatedEnquiry : e)),
        currentEnquiry: state.currentEnquiry?._id === id ? updatedEnquiry : state.currentEnquiry,
        isLoading: false,
      }));
      return updatedEnquiry;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to reject enquiry';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
