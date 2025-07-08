import api from './api';
import { AnalyticsService, ActivityType } from './analytics.service';

export interface Consultation {
  id: number;
  user_id: number;
  professional_id: number;
  user_name: string;
  professional_name: string;
  title: string;
  description: string;
  status: 'pending' | 'scheduled' | 'completed' | 'cancelled';
  scheduled_date: string;
  created_at: string;
  updated_at: string;
}

export const ConsultationService = {
  /**
   * Get all consultations
   */
  getAllConsultations: async () => {
    try {
      const response = await api.get('/admin/consultations');
      return response.data;
    } catch (error) {
      console.error('Error fetching consultations:', error);
      throw error;
    }
  },

  /**
   * Get consultation by ID
   */
  getConsultationById: async (consultationId: number) => {
    try {
      const response = await api.get(`/admin/consultations/${consultationId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching consultation ${consultationId}:`, error);
      throw error;
    }
  },

  /**
   * Create a new consultation
   */
  createConsultation: async (consultationData: Partial<Consultation>) => {
    try {
      const response = await api.post('/admin/consultations', consultationData);
      
      // Log activity
      await AnalyticsService.logActivity(
        ActivityType.CREATE_CONSULTATION,
        `Created consultation: ${consultationData.title}`
      );
      
      return response.data;
    } catch (error) {
      console.error('Error creating consultation:', error);
      throw error;
    }
  },

  /**
   * Update consultation
   */
  updateConsultation: async (consultationId: number, consultationData: Partial<Consultation>) => {
    try {
      const response = await api.put(`/admin/consultations/${consultationId}`, consultationData);
      
      // Log activity
      await AnalyticsService.logActivity(
        ActivityType.UPDATE_CONSULTATION,
        `Updated consultation ID ${consultationId}: ${consultationData.title || ''}`
      );
      
      return response.data;
    } catch (error) {
      console.error(`Error updating consultation ${consultationId}:`, error);
      throw error;
    }
  },

  /**
   * Delete consultation
   */
  deleteConsultation: async (consultationId: number) => {
    try {
      const response = await api.delete(`/admin/consultations/${consultationId}`);
      
      // Log activity
      await AnalyticsService.logActivity(
        ActivityType.DELETE_CONSULTATION,
        `Deleted consultation ID ${consultationId}`
      );
      
      return response.data;
    } catch (error) {
      console.error(`Error deleting consultation ${consultationId}:`, error);
      throw error;
    }
  },

  /**
   * Get consultation statistics
   */
  getConsultationStats: async () => {
    try {
      const response = await api.get('/admin/consultations/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching consultation statistics:', error);
      throw error;
    }
  }
}; 