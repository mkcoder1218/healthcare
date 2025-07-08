import api from './api';

export interface Consultation {
  id: number;
  userId?: number;
  professionalId?: number | null;
  patient: string;
  professional: string;
  date: string;
  time?: string;
  startTime?: string;
  endTime?: string;
  status: string;
  duration: number;
  notes?: string;
  user?: {
    name: string;
    email: string;
  };
}

export interface ConsultationTypeData {
  name: string;
  description: string;
  duration: number;
  price: number;
  is_online: boolean;
}

export const getAllConsultations = async (page = 1, limit = 10): Promise<{ consultations: Consultation[], total: number }> => {
  try {
    const { data } = await api.get(`/admin/consultations?page=${page}&limit=${limit}`);
    return data;
  } catch (error) {
    console.error('Error fetching consultations:', error);
    throw error;
  }
};

export const getConsultationById = async (id: number): Promise<any> => {
  try {
    const { data } = await api.get(`/admin/consultations/${id}`);
    return data;
  } catch (error) {
    console.error(`Error fetching consultation with ID ${id}:`, error);
    throw error;
  }
};

export const updateConsultationStatus = async (id: number, status: string): Promise<Consultation> => {
  try {
    const { data } = await api.patch(`/admin/consultations/${id}/status`, { status });
    return data.consultation;
  } catch (error) {
    console.error(`Error updating consultation status with ID ${id}:`, error);
    throw error;
  }
};

export const assignProfessionalToConsultation = async (consultationId: number, professionalId: number): Promise<Consultation> => {
  try {
    const { data } = await api.patch(`/admin/consultations/${consultationId}/assign`, { professionalId });
    return data;
  } catch (error) {
    console.error(`Error assigning professional to consultation ${consultationId}:`, error);
    throw error;
  }
};

export const createConsultationType = async (consultationData: ConsultationTypeData): Promise<any> => {
  try {
    const { data } = await api.post('/consultations', consultationData);
    return data.consultation;
  } catch (error) {
    console.error('Error creating consultation type:', error);
    throw error;
  }
}; 