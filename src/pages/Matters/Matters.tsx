import { useState, useEffect } from 'react';
import { Button } from '@/components/atoms';
import { CreateMatterModal } from '@/components/organisms';
import styles from './Matters.module.scss';

interface ApiMatter {
  id: string;
  client_id: string;
  fee_earner_id: string;
  client_name: string;
  client_reference: string;
  fee_earner_email: string;
  reference: string;
  description: string;
  status: string;
  status_display: string;
  created_at: string;
  updated_at: string;
}

// Dummy API that returns matters in the requested shape
const fetchDummyMatters = async (): Promise<ApiMatter[]> => {
  // simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 400));

  return [
    {
      id: 'c4d46f73-f808-4b5c-9fad-700ca8599608',
      client_id: '63be9ed4-1631-493a-8019-263e6a765ce5',
      fee_earner_id: '47dc3544-bd34-43f1-95ba-0608a5283ac2',
      client_name: 'Tech Solutions Inc',
      client_reference: 'CLI-001',
      fee_earner_email: 'suryakanchetti13@gmail.com',
      reference: 'CLI-001',
      description: 'Litigation case preparation',
      status: 'open',
      status_display: 'Open',
      created_at: '2025-12-02T10:14:33.182859Z',
      updated_at: '2025-12-02T10:14:33.182859Z',
    },
  ];
};

const Matters = () => {
  const [matters, setMatters] = useState<ApiMatter[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    const loadMatters = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchDummyMatters();
        setMatters(data);
      } catch (err: any) {
        setError(err?.message || 'Failed to load matters');
      } finally {
        setIsLoading(false);
      }
    };

    loadMatters();
  }, []);

  return (
    <div className={styles.matters}>
      <div className={styles.header}>
        <div>
          <h1>Matters</h1>
          <p className={styles.subtitle}>Manage legal matters and cases</p>
        </div>
        <Button variant="primary" onClick={() => setIsCreateModalOpen(true)}>
          + Add Matter
        </Button>
      </div>

      <CreateMatterModal<ApiMatter>
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={(newMatter) => setMatters((prev) => [...prev, newMatter])}
      />

      {error && (
        <div className={styles.error} role="alert">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className={styles.loading}>Loading matters...</div>
      ) : matters.length === 0 ? (
        <div className={styles.empty}>
          <p>No matters found. Matters will appear here once created.</p>
        </div>
      ) : (
        <div className={styles.matterList}>
          <table className={styles.table}>
            <thead>
              <tr>
                    <th>Reference</th>
                    <th>Client Name</th>
                    {/* <th>Client Reference</th> */}
                    <th>Fee Earner Email</th>
                <th>Description</th>
                <th>Created</th>
                    <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {matters.map((matter) => (
                <tr key={matter.id}>
                  <td className={styles.nameCell}>
                    <strong>{matter.reference}</strong>
                  </td>
                  <td>{matter.client_name}</td>
                  {/* <td>{matter.client_reference}</td> */}
                  <td>{matter.fee_earner_email}</td>
                  <td className={styles.descriptionCell}>
                    {matter.description || '—'}
                  </td>
                  <td>{new Date(matter.created_at).toLocaleDateString()}</td>
                  <td>{matter.status_display}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Matters;
