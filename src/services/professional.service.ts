import api from './api';
import { AnalyticsService, ActivityType } from './analytics.service';

export interface Professional {
  id: number;
  user_id: number;
  name: string;
  email: string;
  specialization: string;
  license_number: string;
  years_experience: number;
  is_approved: boolean;
  created_at: string;
}

export const ProfessionalService = {
  /**
   * Get all professionals
   */
  getAllProfessionals: async () => {
    try {
      const response = await api.get('/admin/professionals');
      return response.data;
    } catch (error) {
      console.error('Error fetching professionals:', error);
      throw error;
    }
  },

  /**
   * Get professional by ID
   */
  getProfessionalById: async (professionalId: number) => {
    try {
      const response = await api.get(`/admin/professionals/${professionalId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching professional ${professionalId}:`, error);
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
  approveProfessional: async (professionalId: number) => {
    try {
      const response = await api.put(`/admin/professionals/${professionalId}/approve`);
      
      // Log activity
      await AnalyticsService.logActivity(
        ActivityType.APPROVE_PROFESSIONAL,
        `Approved professional ID ${professionalId}`
      );
      
      return response.data;
    } catch (error) {
      console.error(`Error approving professional ${professionalId}:`, error);
      throw error;
    }
  },

  /**
   * Reject professional
   */
  rejectProfessional: async (professionalId: number) => {
    try {
      const response = await api.put(`/admin/professionals/${professionalId}/reject`);
      
      // Log activity
      await AnalyticsService.logActivity(
        ActivityType.REJECT_PROFESSIONAL,
        `Rejected professional ID ${professionalId}`
      );
      
      return response.data;
    } catch (error) {
      console.error(`Error rejecting professional ${professionalId}:`, error);
      throw error;
    }
  },

  /**
   * Get professional statistics
   */
  getProfessionalStats: async () => {
    try {
      const response = await api.get('/admin/professionals/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching professional statistics:', error);
      throw error;
    }
  }
}; 