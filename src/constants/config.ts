export const API_CONFIG = {
  BASE_URL: 'https://app.wakalinelogistics.com/api/wakalinelogistics/v1/',
  TIMEOUT: 30000,
  HEADERS: {
    'Content-Type': 'application/json',
  },
};

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    REGISTER: 'auth/register',
    LOGIN: 'auth/login',
    SOCIAL_LOGIN: 'auth/social-login',
    LOGOUT: 'auth/logout',
    FORGOT_PASSWORD: 'auth/forgot-password',
    RESET_PASSWORD: 'auth/reset-password',
    USER: 'auth/user',
  },
  
  // Order endpoints
  ORDERS: {
    SUBMIT: 'orders/submit',
    SUBMIT_PUBLIC: 'orders/submit-public',
  },
  
  // Delivery Calculator endpoints
  CALCULATOR: {
    CALCULATE: 'metter/calculate',
    QUOTE: 'metter/quote',
    ZONES: 'metter/zones',
    PRICING_RULES: 'metter/pricing-rules',
    HEALTH: 'metter/health',
  },
  
  // Public API endpoints
  PUBLIC: {
    NEWSLETTER: 'newsletter/subscribe',
    CONTACT: 'contact/enquiry',
  },
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@metter_auth_token',
  USER_DATA: '@metter_user_data',
  API_TOKEN: '@metter_api_token',
};
