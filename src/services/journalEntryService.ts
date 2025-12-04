import apiClient from '@/utils/axios';
import { API_ENDPOINTS } from '@/utils/constants';

export interface JournalLineRequest {
  account_id: string;
  side: 'debit' | 'credit';
  amount: string;
}

export interface CreateJournalEntryRequest {
  description: string;
  lines: JournalLineRequest[];
}

export interface JournalLedgerLine {
  id: string;
  journal_entry: string;
  account: string;
  account_code: string;
  account_name: string;
  debit_amount: string;
  credit_amount: string;
  description: string;
  created_at: string;
}

export interface JournalEntry {
  id: string;
  firm: string;
  matter: string;
  matter_reference: string;
  entry_number: string;
  entry_date: string;
  description: string;
  created_by: string;
  created_by_email: string;
  ledger_lines: JournalLedgerLine[];
  created_at: string;
  updated_at: string;
}

// In-memory dummy store
let dummyJournalEntries: JournalEntry[] = [];

export const journalEntryService = {
  /**
   * List all journal entries for the firm (dummy for now)
   */
  async list(): Promise<JournalEntry[]> {
    try {
      const response = await apiClient.get<JournalEntry[]>(API_ENDPOINTS.JOURNAL_ENTRIES);
      return response.data;
    } catch (error: any) {
      if (
        error.code === 'ERR_NETWORK' ||
        error.code === 'ECONNREFUSED' ||
        error.message?.includes('ERR_CONNECTION_REFUSED')
      ) {
        // Dummy fallback
        await new Promise((resolve) => setTimeout(resolve, 400));
        return [...dummyJournalEntries];
      }
      throw error;
    }
  },

  /**
   * Create a journal entry using provided request body.
   * Uses backend when available, otherwise dummy fallback with the same shape.
   */
  async create(data: CreateJournalEntryRequest): Promise<JournalEntry> {
    try {
      const response = await apiClient.post<JournalEntry>(
        API_ENDPOINTS.JOURNAL_ENTRIES,
        data
      );
      return response.data;
    } catch (error: any) {
      if (
        error.code === 'ERR_NETWORK' ||
        error.code === 'ECONNREFUSED' ||
        error.message?.includes('ERR_CONNECTION_REFUSED')
      ) {
        console.warn('Backend not available, using dummy data for journal entry');
        await new Promise((resolve) => setTimeout(resolve, 400));

        const now = new Date();
        const dateStr = now.toISOString().slice(0, 10);
        const id = crypto.randomUUID();
        const firmId = '090a723c-6d3e-4c5b-bbce-94a4d436b015';
        const matterId = 'c4d46f73-f808-4b5c-9fad-700ca8599608';
        const createdBy = '47dc3544-bd34-43f1-95ba-0608a5283ac2';
        const createdByEmail = 'suryakanchetti13@gmail.com';

        const ledger_lines: JournalLedgerLine[] = data.lines.map((line, index) => ({
          id: crypto.randomUUID(),
          journal_entry: id,
          account: line.account_id,
          account_code: index === 0 ? '1000' : '2100',
          account_name: index === 0 ? 'Office Bank Account' : 'Accounts Payable',
          debit_amount: line.side === 'debit' ? line.amount : '0.00',
          credit_amount: line.side === 'credit' ? line.amount : '0.00',
          description: data.description || '',
          created_at: now.toISOString(),
        }));

        const entry: JournalEntry = {
          id,
          firm: firmId,
          matter: matterId,
          matter_reference: 'CLI-001',
          entry_number: `MAT-${matterId}-${dateStr.replace(/-/g, '')}-0001`,
          entry_date: dateStr,
          description: data.description,
          created_by: createdBy,
          created_by_email: createdByEmail,
          ledger_lines,
          created_at: now.toISOString(),
          updated_at: now.toISOString(),
        };

        // Add the new entry to the dummy store
        dummyJournalEntries.push(entry);
        return entry;
      }
      throw error;
    }
  },
};


