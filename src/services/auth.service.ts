import api from './api';
import { AnalyticsService, ActivityType } from './analytics.service';

export const AuthService = {
  /**
   * Admin login
   */
  login: async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      
      const userData = response.data.user;
      
      // Verify user is an admin
      if (userData.role !== 'admin') {
        throw new Error('Access denied. Admin privileges required.');
      }
      
      // Store token and user data in localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      console.log('Authentication successful:', { userData });
      
      // Log login activity
      await AnalyticsService.logActivity(ActivityType.LOGIN, `Admin ${userData.name} logged in`);
      
      return response.data;
    } catch (error) {
      console.error('Authentication error:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      throw error;
    }
  },
  
  /**
   * Get current logged in admin
   */
  getCurrentUser: () => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) return null;
      
      const user = JSON.parse(userStr);
      // Ensure it's an admin
      if (user && user.role === 'admin') {
        return user;
      }
      
      // If not admin, clear storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return null;
    } catch (err) {
      console.error('Error parsing user data:', err);
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      return null;
    }
  },
  
  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const user = AuthService.getCurrentUser();
    return !!(token && user && user.role === 'admin');
  },
  
  /**
   * Logout admin
   */
  logout: async () => {
    const user = AuthService.getCurrentUser();
    if (user) {
      // Log logout activity before removing the token
      await AnalyticsService.logActivity(ActivityType.LOGOUT, `Admin ${user.name} logged out`);
    }
    
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}; 