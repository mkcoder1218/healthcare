import api from './api';

export const ConsultationService = {
  /**
   * Get all consultation types
   */
  getAllConsultationTypes: async () => {
    try {
      const response = await api.get('/consultations');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get consultation type by ID
   */
  getConsultationTypeById: async (id: number) => {
    try {
      const response = await api.get(`/consultations/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create new consultation type
   */
  createConsultationType: async (data: {
    name: string;
    description?: string;
    duration: number;
    price: number;
    is_online: boolean;
  }) => {
    try {
      const response = await api.post('/consultations', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update consultation type
   */
  updateConsultationType: async (
    id: number,
    data: {
      name?: string;
      description?: string;
      duration?: number;
      price?: number;
      is_online?: boolean;
    }
  ) => {
    try {
      const response = await api.put(`/consultations/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete consultation type
   */
  deleteConsultationType: async (id: number) => {
    try {
      const response = await api.delete(`/consultations/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}; 