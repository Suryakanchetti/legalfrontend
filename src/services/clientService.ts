import apiClient from '@/utils/axios';
import { API_ENDPOINTS } from '@/utils/constants';
import type { Client } from '@/types/common';

export interface CreateClientRequest {
  reference: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
}

export interface UpdateClientRequest {
  reference?: string;
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
}

// In-memory dummy store used when backend API is not available
let dummyClients: Client[] = [
  {
    id: 1,
    reference: 'CLI-001',
    name: 'Tech Solutions Inc',
    email: 'info@techsolutionsu.com',
    phone: '+1-987-654-3210',
    notes: 'Technology client - main corporate account',
    firm: 1,
    firm_name: 'Law Firm',
    created_at: new Date('2024-01-10').toISOString(),
    updated_at: new Date('2024-01-10').toISOString(),
  },
  {
    id: 2,
    reference: 'CLI-002',
    name: 'Acme Corporation',
    email: 'contact@acme.com',
    phone: '+1-555-0101',
    notes: 'General commercial matters',
    firm: 1,
    firm_name: 'Law Firm',
    created_at: new Date('2024-02-05').toISOString(),
    updated_at: new Date('2024-02-05').toISOString(),
  },
  {
    id: 3,
    reference: 'CLI-003',
    name: 'Smith & Associates',
    email: 'info@smithlaw.com',
    phone: '+1-555-0102',
    notes: 'Referral partner firm',
    firm: 1,
    firm_name: 'Law Firm',
    created_at: new Date('2024-03-01').toISOString(),
    updated_at: new Date('2024-03-01').toISOString(),
  },
];

// Client service using API endpoints with dummy fallback (\"dummy APIs\")
export const clientService = {
  /**
   * Get list of all clients in the authenticated user's firm
   * Uses backend API when available, otherwise dummy in-memory store
   */
  async getClients(): Promise<Client[]> {
    try {
      const response = await apiClient.get<Client[]>(API_ENDPOINTS.CLIENTS);
      return response.data;
    } catch (error: any) {
      if (
        error.code === 'ERR_NETWORK' ||
        error.code === 'ECONNREFUSED' ||
        error.message?.includes('ERR_CONNECTION_REFUSED')
      ) {
        // Dummy fallback
        await new Promise((resolve) => setTimeout(resolve, 400));
        return [...dummyClients];
      }
      throw error;
    }
  },

  /**
   * Get a specific client by ID
   */
  async getClientById(id: number): Promise<Client> {
    try {
      const response = await apiClient.get<Client>(`${API_ENDPOINTS.CLIENTS}${id}/`);
      return response.data;
    } catch (error: any) {
      if (
        error.code === 'ERR_NETWORK' ||
        error.code === 'ECONNREFUSED' ||
        error.message?.includes('ERR_CONNECTION_REFUSED')
      ) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const client = dummyClients.find((c) => c.id === id);
        if (!client) {
          throw new Error('Client not found');
        }
        return { ...client };
      }
      throw error;
    }
  },

  /**
   * Create a new client
   */
  async createClient(clientData: CreateClientRequest): Promise<Client> {
    try {
      const response = await apiClient.post<Client>(API_ENDPOINTS.CLIENTS, clientData);
      return response.data;
    } catch (error: any) {
      if (
        error.code === 'ERR_NETWORK' ||
        error.code === 'ECONNREFUSED' ||
        error.message?.includes('ERR_CONNECTION_REFUSED')
      ) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        const newClient: Client = {
          id: dummyClients.length ? Math.max(...dummyClients.map((c) => c.id)) + 1 : 1,
          ...clientData,
          firm: 1,
          firm_name: 'Law Firm',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        dummyClients.push(newClient);
        return { ...newClient };
      }
      throw error;
    }
  },

  /**
   * Update a client
   */
  async updateClient(id: number, clientData: UpdateClientRequest): Promise<Client> {
    try {
      const response = await apiClient.patch<Client>(`${API_ENDPOINTS.CLIENTS}${id}/`, clientData);
      return response.data;
    } catch (error: any) {
      if (
        error.code === 'ERR_NETWORK' ||
        error.code === 'ECONNREFUSED' ||
        error.message?.includes('ERR_CONNECTION_REFUSED')
      ) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        const index = dummyClients.findIndex((c) => c.id === id);
        if (index === -1) {
          throw new Error('Client not found');
        }
        dummyClients[index] = {
          ...dummyClients[index],
          ...clientData,
          updated_at: new Date().toISOString(),
        };
        return { ...dummyClients[index] };
      }
      throw error;
    }
  },

  /**
   * Delete a client
   */
  async deleteClient(id: number): Promise<void> {
    try {
      await apiClient.delete(`${API_ENDPOINTS.CLIENTS}${id}/`);
    } catch (error: any) {
      if (
        error.code === 'ERR_NETWORK' ||
        error.code === 'ECONNREFUSED' ||
        error.message?.includes('ERR_CONNECTION_REFUSED')
      ) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const index = dummyClients.findIndex((c) => c.id === id);
        if (index === -1) {
          throw new Error('Client not found');
        }
        dummyClients.splice(index, 1);
        return;
      }
      throw error;
    }
  },
};

