import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants/config';

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  password_confirmation: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface SocialLoginData {
  provider: 'google' | 'facebook' | 'apple';
  token: string;
  email?: string;
  name?: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  email: string;
  token: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: any;
    token: string;
  };
}

class AuthService {
  async register(data: RegisterData): Promise<AuthResponse> {
    return apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data);
  }

  async login(data: LoginData): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      data
    );
    
    if (response.success && response.data?.token) {
      await apiClient.setAuthToken(response.data.token);
    }
    
    return response;
  }

  async socialLogin(data: SocialLoginData): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.SOCIAL_LOGIN,
      data
    );
    
    if (response.success && response.data?.token) {
      await apiClient.setAuthToken(response.data.token);
    }
    
    return response;
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } finally {
      await apiClient.clearTokens();
    }
  }

  async forgotPassword(data: ForgotPasswordData): Promise<AuthResponse> {
    return apiClient.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, data);
  }

  async resetPassword(data: ResetPasswordData): Promise<AuthResponse> {
    return apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, data);
  }

  async getCurrentUser(): Promise<any> {
    return apiClient.get(API_ENDPOINTS.AUTH.USER);
  }
}

export default new AuthService();
