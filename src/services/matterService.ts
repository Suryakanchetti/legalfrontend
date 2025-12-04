import apiClient from '@/utils/axios';
import { API_ENDPOINTS } from '@/utils/constants';
import type { Matter } from '@/types/common';

export interface CreateMatterRequest {
    name: string;
    description?: string;
    client: number;
}

export interface UpdateMatterRequest {
    name?: string;
    description?: string;
    client?: number;
}

export interface LedgerEntry {
    id: number;
    date: string;
    description: string;
    debit: number;
    credit: number;
    balance: number;
}

export interface MatterWithLedger extends Matter {
    ledger: LedgerEntry[];
    balance: number;
}

// In-memory dummy store used when backend API is not available
let dummyMatters: MatterWithLedger[] = [
    {
        id: 1,
        name: 'Retainer - Tech Solutions Inc',
        description: 'Ongoing corporate advisory and contract review',
        client: 1,
        firm: 1,
        created_at: new Date('2024-01-15').toISOString(),
        updated_at: new Date('2024-01-20').toISOString(),
        balance: 7500.0,
        ledger: [
            {
                id: 1,
                date: '2024-01-15',
                description: 'Initial retainer received',
                debit: 10000.0,
                credit: 0,
                balance: 10000.0,
            },
            {
                id: 2,
                date: '2024-01-18',
                description: 'Contract review - 5 hours @ $500/hr',
                debit: 0,
                credit: 2500.0,
                balance: 7500.0,
            },
        ],
    },
    {
        id: 2,
        name: 'Employment dispute - Acme Corporation',
        description: 'Unfair dismissal claim (defence)',
        client: 2,
        firm: 1,
        created_at: new Date('2024-02-01').toISOString(),
        updated_at: new Date('2024-02-10').toISOString(),
        balance: -1200.0,
        ledger: [
            {
                id: 3,
                date: '2024-02-01',
                description: 'Initial retainer received',
                debit: 3000.0,
                credit: 0,
                balance: 3000.0,
            },
            {
                id: 4,
                date: '2024-02-05',
                description: 'Court filing fees',
                debit: 0,
                credit: 500.0,
                balance: 2500.0,
            },
            {
                id: 5,
                date: '2024-02-08',
                description: 'Preparation of defence - 10 hours @ $350/hr',
                debit: 0,
                credit: 3500.0,
                balance: -1000.0,
            },
            {
                id: 6,
                date: '2024-02-10',
                description: 'Telephone conference with counsel',
                debit: 0,
                credit: 200.0,
                balance: -1200.0,
            },
        ],
    },
    {
        id: 3,
        name: 'IP Licensing - Smith & Associates',
        description: 'Drafting and negotiation of IP licence',
        client: 3,
        firm: 1,
        created_at: new Date('2024-03-05').toISOString(),
        updated_at: new Date('2024-03-05').toISOString(),
        balance: 5000.0,
        ledger: [
            {
                id: 7,
                date: '2024-03-05',
                description: 'Fixed fee agreed and received',
                debit: 5000.0,
                credit: 0,
                balance: 5000.0,
            },
        ],
    },
];

export const matterService = {
    /**
     * Get list of all matters in the authenticated user's firm
     */
    async getMatters(): Promise<Matter[]> {
        try {
            const response = await apiClient.get<Matter[]>(API_ENDPOINTS.MATTERS);
            return response.data;
        } catch (error: any) {
            if (
                error.code === 'ERR_NETWORK' ||
                error.code === 'ECONNREFUSED' ||
                error.message?.includes('ERR_CONNECTION_REFUSED')
            ) {
                await new Promise((resolve) => setTimeout(resolve, 400));
                return dummyMatters.map(({ ledger, balance, ...matter }) => matter);
            }
            throw error;
        }
    },

    /**
     * Get a specific matter by ID with ledger
     */
    async getMatterById(id: number): Promise<MatterWithLedger> {
        try {
            const response = await apiClient.get<MatterWithLedger>(`${API_ENDPOINTS.MATTERS}${id}/`);
            return response.data;
        } catch (error: any) {
            if (
                error.code === 'ERR_NETWORK' ||
                error.code === 'ECONNREFUSED' ||
                error.message?.includes('ERR_CONNECTION_REFUSED')
            ) {
                await new Promise((resolve) => setTimeout(resolve, 300));
                const matter = dummyMatters.find((m) => m.id === id);
                if (!matter) {
                    throw new Error('Matter not found');
                }
                return { ...matter };
            }
            throw error;
        }
    },

    /**
     * Create a new matter
     */
    async createMatter(matterData: CreateMatterRequest): Promise<Matter> {
        try {
            const response = await apiClient.post<Matter>(API_ENDPOINTS.MATTERS, matterData);
            return response.data;
        } catch (error: any) {
            if (
                error.code === 'ERR_NETWORK' ||
                error.code === 'ECONNREFUSED' ||
                error.message?.includes('ERR_CONNECTION_REFUSED')
            ) {
                await new Promise((resolve) => setTimeout(resolve, 400));
                const newMatter: MatterWithLedger = {
                    id: dummyMatters.length ? Math.max(...dummyMatters.map((m) => m.id)) + 1 : 1,
                    ...matterData,
                    firm: 1,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    balance: 0,
                    ledger: [],
                };
                dummyMatters.push(newMatter);
                const { ledger, balance, ...matter } = newMatter;
                return matter;
            }
            throw error;
        }
    },

    /**
     * Update a matter
     */
    async updateMatter(id: number, matterData: UpdateMatterRequest): Promise<Matter> {
        try {
            const response = await apiClient.patch<Matter>(`${API_ENDPOINTS.MATTERS}${id}/`, matterData);
            return response.data;
        } catch (error: any) {
            if (
                error.code === 'ERR_NETWORK' ||
                error.code === 'ECONNREFUSED' ||
                error.message?.includes('ERR_CONNECTION_REFUSED')
            ) {
                await new Promise((resolve) => setTimeout(resolve, 400));
                const index = dummyMatters.findIndex((m) => m.id === id);
                if (index === -1) {
                    throw new Error('Matter not found');
                }
                dummyMatters[index] = {
                    ...dummyMatters[index],
                    ...matterData,
                    updated_at: new Date().toISOString(),
                };
                const { ledger, balance, ...matter } = dummyMatters[index];
                return matter;
            }
            throw error;
        }
    },

    /**
     * Delete a matter
     */
    async deleteMatter(id: number): Promise<void> {
        try {
            await apiClient.delete(`${API_ENDPOINTS.MATTERS}${id}/`);
        } catch (error: any) {
            if (
                error.code === 'ERR_NETWORK' ||
                error.code === 'ECONNREFUSED' ||
                error.message?.includes('ERR_CONNECTION_REFUSED')
            ) {
                await new Promise((resolve) => setTimeout(resolve, 300));
                const index = dummyMatters.findIndex((m) => m.id === id);
                if (index === -1) {
                    throw new Error('Matter not found');
                }
                dummyMatters.splice(index, 1);
                return;
            }
            throw error;
        }
    },
};

