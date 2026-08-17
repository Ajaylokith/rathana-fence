import { create } from 'zustand';
import { inventoryAPI } from '../utils/api';

export const useInventoryStore = create((set, get) => ({
  items: [],
  stats: null,
  lowStockItems: [],
  isLoading: false,
  error: null,

  fetchInventory: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await inventoryAPI.getInventory(params);
      set({ items: response.data.data || response.data, isLoading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to fetch inventory';
      set({ error: errorMsg, isLoading: false });
    }
  },

  fetchStats: async () => {
    try {
      const response = await inventoryAPI.getStats();
      set({ stats: response.data.data || response.data });
    } catch (error) {
      console.error('Failed to fetch inventory stats', error);
    }
  },

  fetchLowStock: async () => {
    try {
      const response = await inventoryAPI.getLowStockItems();
      set({ lowStockItems: response.data.data || response.data });
    } catch (error) {
      console.error('Failed to fetch low stock items', error);
    }
  },

  addItem: async (itemData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await inventoryAPI.addItem(itemData);
      const newItem = response.data.data || response.data;
      set((state) => ({ 
        items: [newItem, ...state.items],
        isLoading: false 
      }));
      // Optionally re-fetch stats
      get().fetchStats();
      return newItem;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to add item';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  updateStock: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await inventoryAPI.updateStock(id, data);
      const updatedItem = response.data.data || response.data;
      set((state) => ({
        items: state.items.map((item) => (item._id === id ? updatedItem : item)),
        isLoading: false,
      }));
      // Re-fetch stats as stock changed
      get().fetchStats();
      get().fetchLowStock();
      return updatedItem;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to update stock';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  deleteItem: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await inventoryAPI.deleteItem(id);
      set((state) => ({
        items: state.items.filter((item) => item._id !== id),
        isLoading: false,
      }));
      get().fetchStats();
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to delete item';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
