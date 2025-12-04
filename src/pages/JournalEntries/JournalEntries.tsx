import { useEffect, useState } from 'react';
import { Button } from '@/components/atoms';
import { journalEntryService, type JournalEntry } from '@/services';
import styles from './JournalEntries.module.scss';

const JournalEntries = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const loadEntries = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await journalEntryService.list();
      setEntries(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load journal entries');
      console.error('Failed to load journal entries:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEntries();
  }, []);

  const handleCreateDummyEntry = async () => {
    try {
      setIsCreating(true);
      setError(null);

      const dummyDescriptions = [
        'Client payment received for legal services rendered',
        'Invoice issued to client for case consultation and research',
        'Office supplies purchase - stationery and printing materials',
        'Professional fees payment to external counsel',
        'Court filing fees and administrative charges',
        'Client retainer deposit received for ongoing matter',
        'Expense reimbursement - travel and accommodation costs',
        'Legal research subscription renewal payment',
      ];

      const randomDescription = dummyDescriptions[Math.floor(Math.random() * dummyDescriptions.length)];

      await journalEntryService.create({
        description: randomDescription,
        lines: [
          {
            account_id: '94f6e0fb-841d-44f2-bbf3-36b341f8efc2',
            side: 'debit',
            amount: '250.00',
          },
          {
            account_id: 'dbec846e-b7b4-4c96-a5d3-8c7045ef31a1',
            side: 'credit',
            amount: '250.00',
          },
        ],
      });

      await loadEntries();
    } catch (err: any) {
      setError(err?.message || 'Failed to create journal entry');
      console.error('Failed to create journal entry:', err);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className={styles.journalEntries}>
      <div className={styles.header}>
        <div>
          <h1>Journal Entries</h1>
          <p className={styles.subtitle}>
            Review and manage your firm&apos;s accounting journal entries.
          </p>
        </div>
        <Button variant="primary" onClick={handleCreateDummyEntry} isLoading={isCreating}>
          + Create Dummy Entry
        </Button>
      </div>

      {error && (
        <div className={styles.error} role="alert">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className={styles.loading}>Loading journal entries...</div>
      ) : entries.length === 0 ? (
        <div className={styles.empty}>
          <p>No journal entries found. Create a dummy entry to see sample data.</p>
        </div>
      ) : (
        <div className={styles.entryList}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Account</th>
                <th>Account Code</th>
                <th>Account Name</th>
                <th>Debit</th>
                <th>Credit</th>
                <th>Description</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {entries.flatMap((entry) =>
                entry.ledger_lines.map((line) => (
                  <tr key={line.id}>
                    <td>{line.account}</td>
                    <td>{line.account_code}</td>
                    <td>{line.account_name}</td>
                    <td>{line.debit_amount}</td>
                    <td>{line.credit_amount}</td>
                    <td className={styles.descriptionCell}>{entry.description || line.description || '—'}</td>
                    <td>{new Date(line.created_at).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default JournalEntries;


