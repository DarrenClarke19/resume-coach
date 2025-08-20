export const STRINGS = {
  // Common
  COMMON: {
    LOADING: 'Loading...',
    ERROR: 'An error occurred',
    SUCCESS: 'Success',
    CANCEL: 'Cancel',
    SAVE: 'Save',
    DELETE: 'Delete',
    EDIT: 'Edit',
    CLOSE: 'Close',
    SUBMIT: 'Submit',
    BACK: 'Back',
    NEXT: 'Next',
    PREVIOUS: 'Previous',
  },

  // Navigation
  NAV: {
    HOME: 'Home',
    DASHBOARD: 'Dashboard',
    PROFILE: 'Profile',
    SETTINGS: 'Settings',
    LOGOUT: 'Logout',
    LOGIN: 'Login',
    REGISTER: 'Register',
  },

  // Auth
  AUTH: {
    LOGIN_TITLE: 'Welcome Back',
    LOGIN_SUBTITLE: 'Sign in to your account',
    REGISTER_TITLE: 'Create Account',
    REGISTER_SUBTITLE: 'Join us today',
    EMAIL: 'Email',
    PASSWORD: 'Password',
    CONFIRM_PASSWORD: 'Confirm Password',
    FORGOT_PASSWORD: 'Forgot Password?',
    REMEMBER_ME: 'Remember me',
    NO_ACCOUNT: "Don't have an account?",
    HAS_ACCOUNT: 'Already have an account?',
    SIGN_UP: 'Sign up',
    SIGN_IN: 'Sign in',
    LOGOUT_CONFIRM: 'Are you sure you want to logout?',
  },

  // Landing Page
  LANDING: {
    HERO_TITLE: 'Resume Coach',
    HERO_SUBTITLE: 'Build professional resumes that get you hired',
    GET_STARTED: 'Get Started',
    LEARN_MORE: 'Learn More',
    FEATURES: {
      TITLE: 'Why Choose Resume Coach?',
      FEATURE_1: {
        TITLE: 'Professional Templates',
        DESCRIPTION: 'Choose from dozens of professionally designed templates',
      },
      FEATURE_2: {
        TITLE: 'AI-Powered Suggestions',
        DESCRIPTION: 'Get intelligent suggestions to improve your resume',
      },
      FEATURE_3: {
        TITLE: 'ATS Optimized',
        DESCRIPTION: 'Ensure your resume passes through applicant tracking systems',
      },
    },
  },

  // Home Page
  HOME: {
    WELCOME: 'Welcome back',
    DASHBOARD_TITLE: 'Your Dashboard',
    RECENT_ACTIVITY: 'Recent Activity',
    QUICK_ACTIONS: 'Quick Actions',
    CREATE_RESUME: 'Create New Resume',
    EDIT_RESUME: 'Edit Resume',
    VIEW_TEMPLATES: 'Browse Templates',
  },

  // Errors
  ERRORS: {
    INVALID_EMAIL: 'Please enter a valid email address',
    PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
    PASSWORDS_DONT_MATCH: 'Passwords do not match',
    REQUIRED_FIELD: 'This field is required',
    NETWORK_ERROR: 'Network error. Please try again.',
    UNAUTHORIZED: 'You are not authorized to access this resource',
  },

  // Success Messages
  SUCCESS: {
    LOGIN_SUCCESS: 'Successfully logged in',
    LOGOUT_SUCCESS: 'Successfully logged out',
    REGISTER_SUCCESS: 'Account created successfully',
    PROFILE_UPDATED: 'Profile updated successfully',
  },
} as const;

export type StringKey = keyof typeof STRINGS; 