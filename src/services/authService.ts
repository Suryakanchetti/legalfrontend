import apiClient from '@/utils/axios';
import { API_ENDPOINTS, STORAGE_KEYS } from '@/utils/constants';
import type {
    LoginRequest,
    SignupRequest,
    AuthResponse,
    RefreshTokenRequest,
    RefreshTokenResponse,
    User,
} from '@/types';

export const authService = {
    /**
     * Login user with email/username and password
     * Calls backend API and stores tokens securely
     * Falls back to dummy data if backend is unavailable
     */
    async login(credentials: LoginRequest): Promise<AuthResponse> {
        // Prepare request body - API accepts either email or username
        const requestBody: { email?: string; username?: string; password: string } = {
            password: credentials.password,
        };

        if (credentials.email) {
            requestBody.email = credentials.email;
        } else if (credentials.username) {
            requestBody.username = credentials.username;
        }

        try {
            // Try to call backend login API
            const response = await apiClient.post<AuthResponse>(
                API_ENDPOINTS.AUTH.LOGIN,
                requestBody
            );

            const authResponse = response.data;

            // Store tokens and user data securely in localStorage
            localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, authResponse.access);
            localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, authResponse.refresh);
            localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(authResponse.user));

            // Optionally store firm data if available
            if (authResponse.firm) {
                localStorage.setItem('firm', JSON.stringify(authResponse.firm));
            }

            return authResponse;
        } catch (error: any) {
            // If backend is not available, use dummy data for development
            if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED' || error.message?.includes('ERR_CONNECTION_REFUSED')) {
                console.warn('Backend not available, using dummy data for login');

                // Simulate API delay
                await new Promise((resolve) => setTimeout(resolve, 500));

                // Dummy login - accept any credentials for development
                const email = credentials.email || credentials.username || 'demo@example.com';
                const mockAuthResponse: AuthResponse = {
                    access: 'dummy_access_token_' + Date.now(),
                    refresh: 'dummy_refresh_token_' + Date.now(),
                    user: {
                        id: 1,
                        email: email,
                        username: email.split('@')[0] || 'demo',
                    },
                    // firm: {
                    //     id: 1,
                    //     name: 'Demo Law Firm',
                    //     created_at: new Date().toISOString(),
                    //     updated_at: new Date().toISOString(),
                    // },
                };

                // Store tokens and user data
                localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, mockAuthResponse.access);
                localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, mockAuthResponse.refresh);
                localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockAuthResponse.user));
                localStorage.setItem('firm', JSON.stringify(mockAuthResponse.firm));

                return mockAuthResponse;
            }

            // Re-throw other errors
            throw error;
        }
    },

    /**
     * Sign up a new user
     */
    async signup(userData: SignupRequest): Promise<User> {
        const requestBody = {
            email: userData.email,
            username: userData.username,
            password: userData.password,
            confirm_password: (userData as any).confirm_password ?? userData.password,
        };

        try {
            const response = await apiClient.post<User>(
                API_ENDPOINTS.AUTH.SIGNUP,
                requestBody
            );
            return response.data;
        } catch (error: any) {
            // Dummy fallback for development when backend is unavailable
            if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED' || error.message?.includes('ERR_CONNECTION_REFUSED')) {
                console.warn('Backend not available, using dummy data for signup');

                // Simulate API delay
                await new Promise((resolve) => setTimeout(resolve, 500));

                // Return a dummy user using the provided request body
                const dummyUser: User = {
                    id: Date.now(),
                    email: requestBody.email,
                    username: requestBody.username,
                    first_name: requestBody.username,
                    last_name: 'User',
                    firm: null,
                    is_active: true,
                    date_joined: new Date().toISOString(),
                };

                return dummyUser;
            }

            throw error;
        }
    },

    /**
     * Refresh access token using refresh token
     */
    async refreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
        const response = await apiClient.post<RefreshTokenResponse>(
            API_ENDPOINTS.AUTH.REFRESH,
            { refresh: refreshToken } as RefreshTokenRequest
        );

        // Update stored access token
        if (response.data.access) {
            localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, response.data.access);
        }

        return response.data;
    },

    /**
     * Get current authenticated user
     */
    async getCurrentUser(): Promise<User> {
        const response = await apiClient.get<User>(API_ENDPOINTS.AUTH.ME);
        return response.data;
    },

    /**
     * Logout user (clear tokens from storage)
     */
    logout(): void {
        localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        localStorage.removeItem('firm');
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated(): boolean {
        return !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    },

    /**
     * Get stored access token
     */
    getAccessToken(): string | null {
        return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    },

    /**
     * Get stored refresh token
     */
    getRefreshToken(): string | null {
        return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    },

    /**
     * Get stored user data
     */
    getStoredUser(): User | null {
        const userStr = localStorage.getItem(STORAGE_KEYS.USER);
        if (!userStr) return null;
        try {
            return JSON.parse(userStr) as User;
        } catch {
            return null;
        }
    },
};

