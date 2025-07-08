import axios from 'axios';
import { handleError } from './utils';

export interface Notification {
  id: string;
  userId: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
  link?: string;
}

const API_URL = '/api/notifications';

// Get all notifications for the current user
export const getNotifications = async (): Promise<{ notifications: Notification[], unreadCount: number }> => {
  try {
    const { data } = await axios.get(API_URL, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return data;
  } catch (error) {
    throw handleError(error);
  }
};

// Get unread notifications count
export const getUnreadCount = async (): Promise<number> => {
  try {
    const { data } = await axios.get(`${API_URL}/unread-count`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return data.unreadCount;
  } catch (error) {
    throw handleError(error);
  }
};

// Mark a notification as read
export const markAsRead = async (id: string): Promise<void> => {
  try {
    await axios.patch(`${API_URL}/${id}/read`, {}, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
  } catch (error) {
    throw handleError(error);
  }
};

// Mark all notifications as read
export const markAllAsRead = async (): Promise<{ count: number }> => {
  try {
    const { data } = await axios.patch(`${API_URL}/mark-all-read`, {}, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return data;
  } catch (error) {
    throw handleError(error);
  }
};

// Delete a notification
export const deleteNotification = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${API_URL}/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
  } catch (error) {
    throw handleError(error);
  }
};

// Delete all notifications
export const deleteAllNotifications = async (): Promise<{ count: number }> => {
  try {
    const { data } = await axios.delete(API_URL, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return data;
  } catch (error) {
    throw handleError(error);
  }
}; 