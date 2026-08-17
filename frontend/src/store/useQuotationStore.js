import { create } from 'zustand';
import { quotationAPI } from '../utils/api';

export const useQuotationStore = create((set, get) => ({
  quotations: [],
  myQuotations: [],
  loading: false,
  error: null,

  // Admin: fetch all quotations
  fetchAllQuotations: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await quotationAPI.getAllQuotations(params);
      const list = response.data.quotations || response.data || [];
      set({ quotations: list, loading: false });
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to fetch quotations';
      set({ error: msg, loading: false });
    }
  },

  // Customer: fetch my quotations
  fetchMyQuotations: async () => {
    set({ loading: true, error: null });
    try {
      const response = await quotationAPI.getMyQuotations();
      const list = response.data || [];
      set({ myQuotations: list, loading: false });
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to fetch your quotations';
      set({ error: msg, loading: false });
    }
  },

  // Admin: update cost breakdown
  updateCostBreakdown: async (id, costBreakdown) => {
    try {
      await quotationAPI.updateQuotation(id, { costBreakdown });
      await get().fetchAllQuotations();
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update cost breakdown';
      set({ error: msg });
      throw error;
    }
  },

  // Admin: reply to a quotation
  replyToQuotation: async (id, message) => {
    try {
      await quotationAPI.replyToQuotation(id, message);
      await get().fetchAllQuotations();
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to send reply';
      set({ error: msg });
      throw error;
    }
  },

  // Admin: send quotation to customer
  sendQuotation: async (id) => {
    try {
      await quotationAPI.sendQuotation(id);
      await get().fetchAllQuotations();
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to send quotation';
      set({ error: msg });
      throw error;
    }
  },

  // Customer: approve quotation
  approveQuotation: async (id) => {
    try {
      await quotationAPI.approveQuotation(id);
      await get().fetchMyQuotations();
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to approve quotation';
      set({ error: msg });
      throw error;
    }
  },

  // Customer: reject quotation
  rejectQuotation: async (id, reason) => {
    try {
      await quotationAPI.rejectQuotation(id, reason);
      await get().fetchMyQuotations();
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to reject quotation';
      set({ error: msg });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));

