import api from './api';

export const ProfessionalService = {
  /**
   * Get all professionals
   */
  getAllProfessionals: async () => {
    try {
      const response = await api.get('/admin/professionals');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get professional by ID
   */
  getProfessionalById: async (id: number) => {
    try {
      const response = await api.get(`/admin/professionals/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update professional status
   */
  updateProfessionalStatus: async (id: number, status: string) => {
    try {
      const response = await api.put(`/admin/professionals/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get professional details with related data (education, work experience, certifications)
   */
  getProfessionalFullProfile: async (id: number) => {
    try {
      const response = await api.get(`/admin/professionals/${id}/profile`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Approve professional
   */
  approveProfessional: async (id: number) => {
    try {
      const response = await api.put(`/admin/professionals/${id}/approve`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Reject professional
   */
  rejectProfessional: async (id: number, reason: string) => {
    try {
      const response = await api.put(`/admin/professionals/${id}/reject`, { reason });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}; 