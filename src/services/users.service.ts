import api from './api';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role: 'user' | 'professional' | 'admin';
}

export const getAllUsers = async (page = 1, limit = 10): Promise<{ users: User[], total: number }> => {
  try {
    const { data } = await api.get(`/admin/users?page=${page}&limit=${limit}`);
    return data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

export const getUserById = async (id: number): Promise<User> => {
  try {
    const { data } = await api.get(`/admin/users/${id}`);
    return data.user;
  } catch (error) {
    console.error(`Error fetching user with ID ${id}:`, error);
    throw error;
  }
};

export const updateUserStatus = async (id: number, status: string): Promise<User> => {
  try {
    const { data } = await api.patch(`/admin/users/${id}/status`, { status });
    return data.user;
  } catch (error) {
    console.error(`Error updating user status with ID ${id}:`, error);
    throw error;
  }
};

export const createUser = async (userData: CreateUserData): Promise<User> => {
  try {
    const { data } = await api.post('/auth/register', userData);
    return data.user;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

export const uploadProfessionalCV = async (cvFile: File): Promise<any> => {
  try {
    const formData = new FormData();
    formData.append('cv', cvFile);
    
    const { data } = await api.post(`/professionals/cv`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return data;
  } catch (error) {
    console.error('Error uploading professional CV:', error);
    throw error;
  }
}; 