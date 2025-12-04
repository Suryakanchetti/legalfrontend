// Application constants
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Legal Accounting System';

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/users/login/',
    SIGNUP: '/api/users/signup/',
    REFRESH: '/api/users/token/refresh/',
    ME: '/api/me/',
  },
  USERS: '/api/users/users/',
  FIRMS: '/api/users/firms/',
  FIRM_USERS: '/api/firmusers/firmusers/',
  CLIENTS: '/api/clients/clients/',
  MATTERS: '/api/matters/matters/',
  JOURNAL_ENTRIES: '/api/accounting/journal-entries/',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
} as const;

