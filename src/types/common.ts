export interface Firm {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface UserWithFirm {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  firm: Firm | null;
  is_active: boolean;
  date_joined: string;
}

export type FirmUserRole = 'cashier' | 'fee_earner' | 'partner' | 'admin';

export interface FirmUser {
  id: number;
  firm: Firm;
  user: number;
  role: FirmUserRole;
  role_display: string;
}

export interface Client {
  id: number;
  reference?: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  firm: number;
  firm_name?: string;
  created_at: string;
  updated_at: string;
}

export interface Matter {
  id: number;
  name: string;
  description?: string;
  client: number;
  firm: number;
  created_at: string;
  updated_at: string;
}

