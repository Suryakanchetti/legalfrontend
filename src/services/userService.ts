import apiClient from '@/utils/axios';
import { API_ENDPOINTS } from '@/utils/constants';
import type { UserWithFirm } from '@/types/common';

export interface UpdateUserRequest {
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  is_active?: boolean;
}

export const userService = {
  /**
   * Get list of all users in the authenticated user's firm
   */
  async getUsers(): Promise<UserWithFirm[]> {
    const response = await apiClient.get<UserWithFirm[]>(API_ENDPOINTS.USERS);
    return response.data;
  },

  /**
   * Get a specific user by ID
   */
  async getUserById(id: number): Promise<UserWithFirm> {
    const response = await apiClient.get<UserWithFirm>(`${API_ENDPOINTS.USERS}${id}/`);
    return response.data;
  },

  /**
   * Update a user
   */
  async updateUser(id: number, userData: UpdateUserRequest): Promise<UserWithFirm> {
    const response = await apiClient.patch<UserWithFirm>(
      `${API_ENDPOINTS.USERS}${id}/`,
      userData
    );
    return response.data;
  },

  /**
   * Delete a user
   */
  async deleteUser(id: number): Promise<void> {
    await apiClient.delete(`${API_ENDPOINTS.USERS}${id}/`);
  },
};

