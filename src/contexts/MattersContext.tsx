import type { ReactNode } from 'react';
import { createContext, useContext, useState, useCallback } from 'react';
import { matterService } from '@/services';
import type { Matter } from '@/types/common';
import type {
  CreateMatterRequest,
  UpdateMatterRequest,
  MatterWithLedger,
} from '@/services/matterService';

interface MattersContextType {
  matters: Matter[];
  isLoading: boolean;
  error: string | null;
  loadMatters: () => Promise<void>;
  getMatterById: (id: number) => Promise<MatterWithLedger | undefined>;
  createMatter: (data: CreateMatterRequest) => Promise<Matter>;
  updateMatter: (id: number, data: UpdateMatterRequest) => Promise<Matter>;
  deleteMatter: (id: number) => Promise<void>;
  refreshMatters: () => Promise<void>;
}

const MattersContext = createContext<MattersContextType | undefined>(undefined);

export const MattersProvider = ({ children }: { children: ReactNode }) => {
  const [matters, setMatters] = useState<Matter[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMatters = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await matterService.getMatters();
      setMatters(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load matters');
      console.error('Failed to load matters:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getMatterById = useCallback(
    async (id: number): Promise<MatterWithLedger | undefined> => {
      try {
        setError(null);
        const matter = await matterService.getMatterById(id);
        return matter;
      } catch (err: any) {
        setError(err?.message || 'Failed to load matter');
        console.error('Failed to load matter:', err);
        return undefined;
      }
    },
    []
  );

  const createMatter = useCallback(
    async (data: CreateMatterRequest): Promise<Matter> => {
      try {
        setError(null);
        const newMatter = await matterService.createMatter(data);
        setMatters((prev) => [...prev, newMatter]);
        return newMatter;
      } catch (err: any) {
        setError(err?.message || 'Failed to create matter');
        console.error('Failed to create matter:', err);
        throw err;
      }
    },
    []
  );

  const updateMatter = useCallback(
    async (id: number, data: UpdateMatterRequest): Promise<Matter> => {
      try {
        setError(null);
        const updatedMatter = await matterService.updateMatter(id, data);
        setMatters((prev) => prev.map((m) => (m.id === id ? updatedMatter : m)));
        return updatedMatter;
      } catch (err: any) {
        setError(err?.message || 'Failed to update matter');
        console.error('Failed to update matter:', err);
        throw err;
      }
    },
    []
  );

  const deleteMatter = useCallback(async (id: number): Promise<void> => {
    try {
      setError(null);
      await matterService.deleteMatter(id);
      setMatters((prev) => prev.filter((m) => m.id !== id));
    } catch (err: any) {
      setError(err?.message || 'Failed to delete matter');
      console.error('Failed to delete matter:', err);
      throw err;
    }
  }, []);

  const refreshMatters = useCallback(async () => {
    await loadMatters();
  }, [loadMatters]);

  return (
    <MattersContext.Provider
      value={{
        matters,
        isLoading,
        error,
        loadMatters,
        getMatterById,
        createMatter,
        updateMatter,
        deleteMatter,
        refreshMatters,
      }}
    >
      {children}
    </MattersContext.Provider>
  );
};

export const useMatters = () => {
  const context = useContext(MattersContext);
  if (context === undefined) {
    throw new Error('useMatters must be used within a MattersProvider');
  }
  return context;
};

