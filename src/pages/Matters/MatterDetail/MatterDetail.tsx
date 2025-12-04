import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/atoms';
import { useMatters, useClients } from '@/contexts';
import type { MatterWithLedger, LedgerEntry } from '@/services/matterService';
import type { Client } from '@/types/common';
import styles from './MatterDetail.module.scss';

const MatterDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getMatterById } = useMatters();
  const { clients, getClientById } = useClients();
  const [matter, setMatter] = useState<MatterWithLedger | null>(null);
  const [client, setClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showBalanceExplanation, setShowBalanceExplanation] = useState(false);

  useEffect(() => {
    if (id) {
      loadMatter(parseInt(id));
    }
  }, [id]);

  const loadMatter = async (matterId: number) => {
    try {
      setIsLoading(true);
      const matterData = await getMatterById(matterId);
      if (matterData) {
        setMatter(matterData);
        
        // Load client details
        const clientData = await getClientById(matterData.client);
        if (clientData) {
          setClient(clientData);
        } else {
          // Fallback to clients from context if available
          const clientFromContext = clients.find((c) => c.id === matterData.client);
          if (clientFromContext) {
            setClient(clientFromContext);
          }
        }
      }
    } catch (error) {
      console.error('Failed to load matter:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getBalanceExplanation = () => {
    if (!matter) return '';

    const totalDebits = matter.ledger.reduce((sum, entry) => sum + entry.debit, 0);
    const totalCredits = matter.ledger.reduce((sum, entry) => sum + entry.credit, 0);
    const balance = totalDebits - totalCredits;

    if (balance > 0) {
      return `This matter has a positive balance of ${formatCurrency(balance)}. This represents funds held in trust or prepaid fees that have not yet been earned.`;
    } else if (balance < 0) {
      return `This matter has a negative balance of ${formatCurrency(Math.abs(balance))}. This indicates that more work has been billed than has been paid, representing outstanding fees owed by the client.`;
    } else {
      return 'This matter has a zero balance, meaning all payments and charges are in balance.';
    }
  };

  if (isLoading) {
    return (
      <div className={styles.matterDetail}>
        <div className={styles.loading}>Loading matter details...</div>
      </div>
    );
  }

  if (!matter) {
    return (
      <div className={styles.matterDetail}>
        <div className={styles.error}>
          <p>Matter not found.</p>
          <Button variant="primary" onClick={() => navigate('/matters')}>
            Back to Matters
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.matterDetail}>
      <div className={styles.header}>
        <div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/matters')}>
            ← Back to Matters
          </Button>
          <h1>{matter.name}</h1>
          {client && (
            <p className={styles.clientName}>Client: {client.name}</p>
          )}
          {matter.description && (
            <p className={styles.description}>{matter.description}</p>
          )}
        </div>
        <div className={styles.balanceSection}>
          <div className={styles.balance}>
            <span className={styles.balanceLabel}>Current Balance</span>
            <span
              className={`${styles.balanceAmount} ${
                matter.balance >= 0 ? styles.positive : styles.negative
              }`}
            >
              {formatCurrency(matter.balance)}
            </span>
          </div>
          <Button
            variant="outline"
            onClick={() => setShowBalanceExplanation(!showBalanceExplanation)}
          >
            {showBalanceExplanation ? 'Hide' : 'Explain'} Balance
          </Button>
        </div>
      </div>

      {showBalanceExplanation && (
        <div className={styles.balanceExplanation}>
          <p>{getBalanceExplanation()}</p>
        </div>
      )}

      <div className={styles.ledgerSection}>
        <h2>Ledger</h2>
        <div className={styles.ledgerTable}>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th className={styles.numberCell}>Debit</th>
                <th className={styles.numberCell}>Credit</th>
                <th className={styles.numberCell}>Balance</th>
              </tr>
            </thead>
            <tbody>
              {matter.ledger.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.emptyLedger}>
                    No ledger entries yet
                  </td>
                </tr>
              ) : (
                matter.ledger.map((entry: LedgerEntry) => (
                  <tr key={entry.id}>
                    <td>{new Date(entry.date).toLocaleDateString()}</td>
                    <td>{entry.description}</td>
                    <td className={styles.numberCell}>
                      {entry.debit > 0 ? formatCurrency(entry.debit) : '—'}
                    </td>
                    <td className={styles.numberCell}>
                      {entry.credit > 0 ? formatCurrency(entry.credit) : '—'}
                    </td>
                    <td
                      className={`${styles.numberCell} ${
                        entry.balance >= 0 ? styles.positive : styles.negative
                      }`}
                    >
                      {formatCurrency(entry.balance)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MatterDetail;

