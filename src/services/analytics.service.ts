import api from './api';

export enum ActivityType {
  LOGIN = 'login',
  LOGOUT = 'logout',
  VIEW_DASHBOARD = 'view_dashboard',
  VIEW_USERS = 'view_users',
  VIEW_PROFESSIONALS = 'view_professionals',
  CREATE_USER = 'create_user',
  UPDATE_USER = 'update_user',
  DELETE_USER = 'delete_user',
  APPROVE_PROFESSIONAL = 'approve_professional',
  REJECT_PROFESSIONAL = 'reject_professional',
  CREATE_CONSULTATION = 'create_consultation',
  UPDATE_CONSULTATION = 'update_consultation',
  DELETE_CONSULTATION = 'delete_consultation'
}

export interface ActivityLog {
  id: number;
  admin_id: number;
  admin_name: string;
  action: string;
  details: string;
  ip_address: string;
  created_at: string;
}

export const AnalyticsService = {
  /**
   * Log an admin activity
   */
  logActivity: async (action: ActivityType, details: string = '') => {
    try {
      const response = await api.post('/admin/activity-logs', { action, details });
      return response.data;
    } catch (error) {
      console.error('Error logging activity:', error);
      // Don't throw, we don't want analytics to break app functionality
    }
  },

  /**
   * Get all activity logs
   */
  getActivityLogs: async (page: number = 1, limit: number = 20) => {
    try {
      const response = await api.get(`/admin/activity-logs?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching activity logs:', error);
      throw error;
    }
  },

  /**
   * Get activity logs by admin
   */
  getActivityLogsByAdmin: async (adminId: number, page: number = 1, limit: number = 20) => {
    try {
      const response = await api.get(`/admin/activity-logs/admin/${adminId}?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching admin activity logs:', error);
      throw error;
    }
  },

  /**
   * Get activity logs by action type
   */
  getActivityLogsByType: async (action: ActivityType, page: number = 1, limit: number = 20) => {
    try {
      const response = await api.get(`/admin/activity-logs/action/${action}?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching activity logs by type:', error);
      throw error;
    }
  },

  /**
   * Get activity logs statistics
   */
  getActivityStats: async (days: number = 7) => {
    try {
      const response = await api.get(`/admin/activity-logs/stats?days=${days}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching activity statistics:', error);
      throw error;
    }
  }
}; 