import { ALWAYS_DUMMY_MODE, getMockApiResult } from './mock/mockRouter';

const API_PREFIX = '/app/signup';

const request = async (method, path, data = null) => {
  if (ALWAYS_DUMMY_MODE) {
    return getMockApiResult({ method, url: `${API_PREFIX}${path}`, data });
  }
  return getMockApiResult({ method, url: `${API_PREFIX}${path}`, data });
};

/**
 * App Signup Consent API Service
 */
const appSignupConsentService = {
  /**
   * Get consent details by token
   */
  getConsent: async (token) => {
    return request('get', `/consent/${token}`);
  },

  /**
   * Check if parent email already has an account
   */
  checkParentExists: async (token) => {
    return request('get', `/consent/${token}/check-parent`);
  },

  /**
   * Register new parent account
   */
  registerParent: async (token, data) => {
    return request('post', `/consent/${token}/parent`, data);
  },

  /**
   * Login existing parent
   */
  loginParent: async (token, data) => {
    return request('post', `/consent/${token}/parent/login`, data);
  },

  /**
   * Accept terms and conditions
   */
  acceptTerms: async (token, data) => {
    return request('post', `/consent/${token}/terms`, data);
  },

  /**
   * Get existing children for parent
   */
  getExistingChildren: async (token) => {
    return request('get', `/consent/${token}/children`);
  },

  /**
   * Check if handle is available
   */
  checkHandle: async (handle) => {
    return request('get', `/consent/check-handle/${handle}`);
  },

  /**
   * Create child account (UNDER_13 flow)
   */
  createChild: async (token, data) => {
    return request('post', `/consent/${token}/child`, data);
  },

  /**
   * Grant teen consent (13-17 flow)
   * Updates existing teen account's parentalConsent status instead of creating new account
   */
  grantTeenConsent: async (token) => {
    return request('post', `/consent/${token}/grant-teen-consent`);
  },

  /**
   * Complete consent flow
   */
  completeConsent: async (token) => {
    return request('post', `/consent/${token}/complete`);
  },

  /**
   * Upload ID document
   */
  uploadIdDocument: async (token, file) => {
    return request('post', `/consent/${token}/upload-id`, { fileName: file?.name || 'dummy-id.png' });
  },

  /**
   * Resend consent email
   */
  resendEmail: async (token) => {
    return request('post', `/consent/${token}/resend-email`);
  },

  /**
   * Get player signup details by playerSignupToken (13-18 academy flow)
   */
  getPlayerSignup: async (token) => {
    return request('get', `/consent/player-signup/${token}`);
  },

  /**
   * Complete player signup (13-18 academy flow)
   */
  completePlayerSignup: async (token, data) => {
    return request('post', `/consent/player-signup/${token}`, data);
  },
};

export default appSignupConsentService;
