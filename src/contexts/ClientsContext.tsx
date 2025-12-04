import type { ReactNode } from 'react';
import { createContext, useContext, useState, useCallback } from 'react';
import { clientService } from '@/services';
import type { Client } from '@/types/common';
import type { CreateClientRequest, UpdateClientRequest } from '@/services/clientService';

interface ClientsContextType {
  clients: Client[];
  isLoading: boolean;
  error: string | null;
  loadClients: () => Promise<void>;
  createClient: (data: CreateClientRequest) => Promise<Client>;
  updateClient: (id: number, data: UpdateClientRequest) => Promise<Client>;
  deleteClient: (id: number) => Promise<void>;
  getClientById: (id: number) => Promise<Client | undefined>;
  refreshClients: () => Promise<void>;
}

const ClientsContext = createContext<ClientsContextType | undefined>(undefined);

export const ClientsProvider = ({ children }: { children: ReactNode }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadClients = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await clientService.getClients();
      setClients(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load clients');
      console.error('Failed to load clients:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createClient = useCallback(async (data: CreateClientRequest): Promise<Client> => {
    try {
      setError(null);
      const newClient = await clientService.createClient(data);
      setClients((prev) => [...prev, newClient]);
      return newClient;
    } catch (err: any) {
      setError(err?.message || 'Failed to create client');
      console.error('Failed to create client:', err);
      throw err;
    }
  }, []);

  const getClientById = useCallback(async (id: number): Promise<Client | undefined> => {
    try {
      const client = await clientService.getClientById(id);
      return client;
    } catch (err: any) {
      setError(err?.message || 'Failed to load client');
      console.error('Failed to load client:', err);
      return undefined;
    }
  }, []);

  const updateClient = useCallback(async (id: number, data: UpdateClientRequest): Promise<Client> => {
    try {
      setError(null);
      const updatedClient = await clientService.updateClient(id, data);
      setClients((prev) => prev.map((c) => (c.id === id ? updatedClient : c)));
      return updatedClient;
    } catch (err: any) {
      setError(err?.message || 'Failed to update client');
      console.error('Failed to update client:', err);
      throw err;
    }
  }, []);

  const deleteClient = useCallback(async (id: number): Promise<void> => {
    try {
      setError(null);
      await clientService.deleteClient(id);
      setClients((prev) => prev.filter((c) => c.id !== id));
    } catch (err: any) {
      setError(err?.message || 'Failed to delete client');
      console.error('Failed to delete client:', err);
      throw err;
    }
  }, []);

  const refreshClients = useCallback(async () => {
    await loadClients();
  }, [loadClients]);

  return (
    <ClientsContext.Provider
      value={{
        clients,
        isLoading,
        error,
        loadClients,
        createClient,
        updateClient,
        deleteClient,
        getClientById,
        refreshClients,
      }}
    >
      {children}
    </ClientsContext.Provider>
  );
};

export const useClients = () => {
  const context = useContext(ClientsContext);
  if (context === undefined) {
    throw new Error('useClients must be used within a ClientsProvider');
  }
  return context;
};

