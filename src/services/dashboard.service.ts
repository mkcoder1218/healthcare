import api from './api';

export interface DashboardStats {
  userStats: {
    total: number;
    active: number;
    increase: number;
  };
  professionalStats: {
    total: number;
    approved: number;
    pending: number;
  };
  consultationStats: {
    active: number;
    completed: number;
    increase: number;
  };
  userGrowth: Array<{ date: string; users: number }>;
  consultationsByStatus: Array<{ name: string; value: number }>;
  recentActivity: Array<{
    id: number;
    user: string;
    action: string;
    timestamp: string;
    details: string;
  }>;
}

export const getDashboardData = async (days = 30): Promise<DashboardStats> => {
  try {
    const { data } = await api.get(`/admin/dashboard?days=${days}`);
    return data;
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
};

export const getActivityLogs = async (page = 1, limit = 10): Promise<any> => {
  try {
    const { data } = await api.get(`/admin/activity-logs?page=${page}&limit=${limit}`);
    return data;
  } catch (error) {
    console.error('Error fetching activity logs:', error);
    throw error;
  }
}; 