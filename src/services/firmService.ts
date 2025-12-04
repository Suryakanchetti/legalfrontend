import apiClient from '@/utils/axios';
import { API_ENDPOINTS } from '@/utils/constants';
import type { Firm } from '@/types/common';

export const firmService = {
  /**
   * Get list of firms (will only return the authenticated user's firm)
   */
  async getFirms(): Promise<Firm[]> {
    const response = await apiClient.get<Firm[]>(API_ENDPOINTS.FIRMS);
    return response.data;
  },

  /**
   * Get a specific firm by ID
   */
  async getFirmById(id: number): Promise<Firm> {
    const response = await apiClient.get<Firm>(`${API_ENDPOINTS.FIRMS}${id}/`);
    return response.data;
  },
};

