// Dummy dashboard stats service using in-memory data
// This simulates async API calls so the UI can be wired now and
// swapped to real backend endpoints later.

export interface RevenuePoint {
  month: string;
  value: number;
}

export interface MatterBreakdownItem {
  label: string;
  value: number;
}

export interface DashboardStats {
  totalClients: number;
  activeMatters: number;
  openInvoices: number;
  trustBalance: number;
  revenueLast12Months: RevenuePoint[];
  mattersByStatus: MatterBreakdownItem[];
}

const mockStats: DashboardStats = {
  totalClients: 42,
  activeMatters: 18,
  openInvoices: 7,
  trustBalance: 23450.75,
  revenueLast12Months: [
    { month: 'Jan', value: 5200 },
    { month: 'Feb', value: 6100 },
    { month: 'Mar', value: 4800 },
    { month: 'Apr', value: 7300 },
    { month: 'May', value: 6900 },
    { month: 'Jun', value: 7500 },
    { month: 'Jul', value: 8000 },
    { month: 'Aug', value: 8200 },
    { month: 'Sep', value: 7900 },
    { month: 'Oct', value: 8600 },
    { month: 'Nov', value: 9100 },
    { month: 'Dec', value: 9700 },
  ],
  mattersByStatus: [
    { label: 'Open', value: 12 },
    { label: 'Pending', value: 4 },
    { label: 'Closed', value: 6 },
  ],
};

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockStats;
  },
};


