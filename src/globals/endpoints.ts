// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://localhost:7040/api',
} as const;

export const ENDPOINTS = {
  // Public routes
  LANDING: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  
  // Protected routes
  HOME: '/home',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  
  // API endpoints
  API: {
    AUTH: {
      LOGIN: '/api/auth/login',
      LOGOUT: '/api/auth/logout',
      REGISTER: '/api/auth/register',
      VERIFY: '/api/auth/verify',
    },
    USER: {
      PROFILE: '/api/user/profile',
      UPDATE: '/api/user/update',
    },
    RESUME: {
      UPLOAD: '/Resume/upload',
    },
  },
} as const;

export type EndpointKey = keyof typeof ENDPOINTS; 