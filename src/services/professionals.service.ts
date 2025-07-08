import api from './api';

export interface Professional {
  id: number;
  name: string;
  email: string;
  specialty: string;
  status: string;
  patients: number;
}

export interface ProfessionalCreateData {
  name: string;
  email: string;
  password: string;
}

export const getAllProfessionals = async (page = 1, limit = 10): Promise<{ professionals: Professional[], total: number }> => {
  try {
    const { data } = await api.get(`/admin/professionals?page=${page}&limit=${limit}`);
    return data;
  } catch (error) {
    console.error('Error fetching professionals:', error);
    throw error;
  }
};

export const getProfessionalById = async (id: number): Promise<Professional> => {
  try {
    const { data } = await api.get(`/admin/professionals/${id}`);
    return data.professional;
  } catch (error) {
    console.error(`Error fetching professional with ID ${id}:`, error);
    throw error;
  }
};

export const updateProfessionalStatus = async (id: number, status: string): Promise<Professional> => {
  try {
    const { data } = await api.patch(`/admin/professionals/${id}/status`, { status });
    return data.professional;
  } catch (error) {
    console.error(`Error updating professional status with ID ${id}:`, error);
    throw error;
  }
};

export const createProfessional = async (professionalData: ProfessionalCreateData): Promise<any> => {
  try {
    const payload = {
      name: professionalData.name,
      email: professionalData.email,
      password: professionalData.password,
      role: 'professional'
    };
    
    const { data } = await api.post('/auth/register', payload);
    return data.user;
  } catch (error) {
    console.error('Error creating professional user:', error);
    throw error;
  }
};

export const uploadProfessionalCV = async (professionalId: number, cvFile: File): Promise<any> => {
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