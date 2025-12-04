import { useEffect, useState } from 'react';
import styles from './Dashboard.module.scss';
import type { DashboardStats } from '@/services/dashboardService';
import { dashboardService } from '@/services';

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const loadStats = async () => {
      try {
        const data = await dashboardService.getStats();
        if (isMounted) {
          setStats(data);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err?.message || 'Failed to load dashboard stats.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadStats();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Dashboard</h1>
        <p>Key firm metrics and performance at a glance.</p>
      </div>

      {isLoading && <div className={styles.stateMessage}>Loading dashboard...</div>}
      {error && !isLoading && (
        <div className={styles.stateMessageError}>{error}</div>
      )}

      {stats && !isLoading && !error && (
        <>
          {/* Metric Cards */}
          <section className={styles.cardsGrid} aria-label="Key metrics">
            <article className={styles.card}>
              <div className={styles.cardLabel}>Total Clients</div>
              <div className={styles.cardValue}>{stats.totalClients}</div>
              <div className={styles.cardHint}>Active contacts in your firm</div>
            </article>

            <article className={styles.card}>
              <div className={styles.cardLabel}>Active Matters</div>
              <div className={styles.cardValue}>{stats.activeMatters}</div>
              <div className={styles.cardHint}>Matters currently in progress</div>
            </article>

            <article className={styles.card}>
              <div className={styles.cardLabel}>Open Invoices</div>
              <div className={styles.cardValue}>{stats.openInvoices}</div>
              <div className={styles.cardHint}>Awaiting payment</div>
            </article>

            <article className={styles.card}>
              <div className={styles.cardLabel}>Trust Balance</div>
              <div className={styles.cardValue}>
                ${stats.trustBalance.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </div>
              <div className={styles.cardHint}>Client funds held in trust</div>
            </article>
          </section>

          {/* Charts */}
          <section className={styles.chartsGrid} aria-label="Charts">
            {/* Revenue trend - simple line chart using SVG */}
            <article className={styles.chartCard}>
              <header className={styles.chartHeader}>
                <h2>Revenue (Last 12 Months)</h2>
                <span className={styles.chartSub}>Dummy data for demo</span>
              </header>
              <div className={styles.chartBody}>
                <svg
                  className={styles.lineChart}
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                >
                  {/* Background grid */}
                  <path
                    d="M0 35 H100"
                    className={styles.chartGridLine}
                  />
                  <path
                    d="M0 25 H100"
                    className={styles.chartGridLine}
                  />
                  <path
                    d="M0 15 H100"
                    className={styles.chartGridLine}
                  />

                  {/* Line plot */}
                  {(() => {
                    const max = Math.max(
                      ...stats.revenueLast12Months.map((p) => p.value)
                    );
                    const min = Math.min(
                      ...stats.revenueLast12Months.map((p) => p.value)
                    );
                    const range = max - min || 1;
                    const points = stats.revenueLast12Months.map((p, idx) => {
                      const x =
                        (idx / (stats.revenueLast12Months.length - 1 || 1)) * 100;
                      const normalized = (p.value - min) / range;
                      const y = 35 - normalized * 20; // keep some padding
                      return `${x},${y}`;
                    });
                    return (
                      <polyline
                        className={styles.linePath}
                        points={points.join(' ')}
                      />
                    );
                  })()}
                </svg>
                <div className={styles.chartXAxis}>
                  {stats.revenueLast12Months.map((p) => (
                    <span key={p.month}>{p.month}</span>
                  ))}
                </div>
              </div>
            </article>

            {/* Matters by status - simple bar chart */}
            <article className={styles.chartCard}>
              <header className={styles.chartHeader}>
                <h2>Matters by Status</h2>
                <span className={styles.chartSub}>Dummy data for demo</span>
              </header>
              <div className={styles.chartBody}>
                <div className={styles.barChart}>
                  {(() => {
                    const max = Math.max(
                      ...stats.mattersByStatus.map((s) => s.value)
                    );
                    const range = max || 1;
                    return stats.mattersByStatus.map((s) => (
                      <div key={s.label} className={styles.barGroup}>
                        <div className={styles.barLabelRow}>
                          <span className={styles.barLabel}>{s.label}</span>
                          <span className={styles.barValue}>{s.value}</span>
                        </div>
                        <div className={styles.barTrack}>
                          <div
                            className={styles.barFill}
                            style={{ width: `${(s.value / range) * 100}%` }}
                          />
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </div>
            </article>
          </section>
        </>
      )}
    </div>
  );
};

export default Dashboard;

