import apiClient from '@/utils/axios';
import { API_ENDPOINTS } from '@/utils/constants';
import type { FirmUser, FirmUserRole } from '@/types/common';

export interface CreateFirmUserRequest {
  firm_id: number;
  user: number;
  role: FirmUserRole;
}

export interface UpdateFirmUserRequest {
  role?: FirmUserRole;
}

export const firmUserService = {
  /**
   * Get list of all firm-user relationships in the authenticated user's firm
   */
  async getFirmUsers(): Promise<FirmUser[]> {
    const response = await apiClient.get<FirmUser[]>(API_ENDPOINTS.FIRM_USERS);
    return response.data;
  },

  /**
   * Get a specific firm-user relationship by ID
   */
  async getFirmUserById(id: number): Promise<FirmUser> {
    const response = await apiClient.get<FirmUser>(`${API_ENDPOINTS.FIRM_USERS}${id}/`);
    return response.data;
  },

  /**
   * Create a new firm-user relationship
   */
  async createFirmUser(firmUserData: CreateFirmUserRequest): Promise<FirmUser> {
    const response = await apiClient.post<FirmUser>(
      API_ENDPOINTS.FIRM_USERS,
      firmUserData
    );
    return response.data;
  },

  /**
   * Update a firm-user relationship
   */
  async updateFirmUser(id: number, firmUserData: UpdateFirmUserRequest): Promise<FirmUser> {
    const response = await apiClient.patch<FirmUser>(
      `${API_ENDPOINTS.FIRM_USERS}${id}/`,
      firmUserData
    );
    return response.data;
  },

  /**
   * Delete a firm-user relationship
   */
  async deleteFirmUser(id: number): Promise<void> {
    await apiClient.delete(`${API_ENDPOINTS.FIRM_USERS}${id}/`);
  },
};

