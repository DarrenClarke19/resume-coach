// Environment Configuration
export const ENV_CONFIG = {
  // API Configuration
  API: {
    BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://localhost:7040/api',
  },
  
  // App Configuration
  APP: {
    NAME: 'Resume Coach',
    VERSION: '1.0.0',
    ENVIRONMENT: process.env.NODE_ENV || 'development',
  },
} as const;

// Helper function to get API URL
export const getApiUrl = (endpoint: string): string => {
  return `${ENV_CONFIG.API.BASE_URL}${endpoint}`;
};

