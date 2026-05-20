// API Constants
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh'
  },
  CONTACTS: {
    GET_ALL: '/contacts',
    CREATE: '/contacts',
    UPDATE: '/contacts/:id',
    DELETE: '/contacts/:id'
  },
  CAMPAIGNS: {
    GET_ALL: '/campaigns',
    CREATE: '/campaigns',
    UPDATE: '/campaigns/:id',
    DELETE: '/campaigns/:id'
  },
  MESSAGES: {
    SEND: '/messages/send',
    GET_ALL: '/messages',
    GET_STATUS: '/messages/:id'
  }
};

// Message Status
export const MESSAGE_STATUS = {
  PENDING: 'pending',
  SENDING: 'sending',
  DELIVERED: 'delivered',
  FAILED: 'failed',
  SEEN: 'seen'
};

// Campaign Status
export const CAMPAIGN_STATUS = {
  DRAFT: 'draft',
  SCHEDULED: 'scheduled',
  RUNNING: 'running',
  SENT: 'sent',
  FAILED: 'failed',
  PAUSED: 'paused'
};

// Notification Types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 25, 50, 100]
};

// File Size Limits (in bytes)
export const FILE_LIMITS = {
  IMAGE: 5 * 1024 * 1024, // 5MB
  CSV: 10 * 1024 * 1024, // 10MB
  DOCUMENT: 20 * 1024 * 1024 // 20MB
};

// Regex Patterns
export const PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s\-()]{10,}$/,
  URL: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'app_token',
  USER: 'app_user',
  THEME: 'app_theme',
  PREFERENCES: 'app_preferences'
};

// Debounce Delays
export const DEBOUNCE_DELAYS = {
  SEARCH: 500,
  RESIZE: 300,
  SCROLL: 300,
  INPUT: 300
};

// Toast Duration (ms)
export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 5000
};

// API Timeout (ms)
export const API_TIMEOUT = 30000;

// Max Retries
export const MAX_RETRIES = 3;

// Chart Colors
export const CHART_COLORS = {
  PRIMARY: '#6C63FF',
  SECONDARY: '#00C2FF',
  SUCCESS: '#10B981',
  ERROR: '#EF4444',
  WARNING: '#F59E0B',
  INFO: '#3B82F6'
};

// Feature Flags
export const FEATURE_FLAGS = {
  ENABLE_ANALYTICS: true,
  ENABLE_REPORTS: true,
  ENABLE_TEAM: false,
  ENABLE_API: false,
  ENABLE_WEBHOOKS: false
};
