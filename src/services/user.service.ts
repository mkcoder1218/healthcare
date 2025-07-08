import api from './api';
import { AnalyticsService, ActivityType } from './analytics.service';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

export const UserService = {
  /**
   * Get all users
   */
  getAllUsers: async () => {
    try {
      const response = await api.get('/admin/users');
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  /**
   * Get user by ID
   */
  getUserById: async (userId: number) => {
    try {
      const response = await api.get(`/admin/users/${userId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching user ${userId}:`, error);
      throw error;
    }
  },

  /**
   * Create a new user
   */
  createUser: async (userData: Partial<User>) => {
    try {
      const response = await api.post('/admin/users', userData);
      
      // Log activity
      await AnalyticsService.logActivity(
        ActivityType.CREATE_USER,
        `Created new user: ${userData.name} (${userData.email})`
      );
      
      return response.data;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  /**
   * Update user
   */
  updateUser: async (userId: number, userData: Partial<User>) => {
    try {
      const response = await api.put(`/admin/users/${userId}`, userData);
      
      // Log activity
      await AnalyticsService.logActivity(
        ActivityType.UPDATE_USER,
        `Updated user ID ${userId}: ${userData.name || ''}`
      );
      
      return response.data;
    } catch (error) {
      console.error(`Error updating user ${userId}:`, error);
      throw error;
    }
  },

  /**
   * Delete user
   */
  deleteUser: async (userId: number) => {
    try {
      const response = await api.delete(`/admin/users/${userId}`);
      
      // Log activity
      await AnalyticsService.logActivity(
        ActivityType.DELETE_USER,
        `Deleted user ID ${userId}`
      );
      
      return response.data;
    } catch (error) {
      console.error(`Error deleting user ${userId}:`, error);
      throw error;
    }
  }
}; 