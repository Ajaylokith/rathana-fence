import { create } from 'zustand';
import { projectAPI } from '../utils/api';

export const useProjectStore = create((set, get) => ({
  projects: [],
  myProjects: [],
  currentProject: null,
  isLoading: false,
  error: null,

  fetchAllProjects: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await projectAPI.getAllProjects(params);
      set({ projects: response.data.data || response.data, isLoading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to fetch projects';
      set({ error: errorMsg, isLoading: false });
    }
  },

  fetchMyProjects: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await projectAPI.getMyProjects();
      set({ myProjects: response.data.data || response.data, isLoading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to fetch your projects';
      set({ error: errorMsg, isLoading: false });
    }
  },

  fetchProject: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await projectAPI.getProject(id);
      set({ currentProject: response.data.data || response.data, isLoading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to fetch project details';
      set({ error: errorMsg, isLoading: false });
    }
  },

  createProject: async (projectData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await projectAPI.createProject(projectData);
      const newProject = response.data.data || response.data;
      set((state) => ({
        projects: [newProject, ...state.projects],
        isLoading: false,
      }));
      return newProject;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to create project';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  updateProjectStatus: async (id, status, notes) => {
    set({ isLoading: true, error: null });
    try {
      const response = await projectAPI.updateProjectStatus(id, status, notes);
      const updatedProject = response.data.data || response.data;
      set((state) => ({
        projects: state.projects.map((p) => (p._id === id ? updatedProject : p)),
        myProjects: state.myProjects.map((p) => (p._id === id ? updatedProject : p)),
        currentProject: state.currentProject?._id === id ? updatedProject : state.currentProject,
        isLoading: false,
      }));
      return updatedProject;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to update project status';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  updateProjectProgress: async (id, progress) => {
    set({ isLoading: true, error: null });
    try {
      const response = await projectAPI.updateProjectProgress(id, progress);
      const updatedProject = response.data.data || response.data;
      set((state) => ({
        projects: state.projects.map((p) => (p._id === id ? updatedProject : p)),
        myProjects: state.myProjects.map((p) => (p._id === id ? updatedProject : p)),
        currentProject: state.currentProject?._id === id ? updatedProject : state.currentProject,
        isLoading: false,
      }));
      return updatedProject;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to update project progress';
      set({ error: errorMsg, isLoading: false });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
