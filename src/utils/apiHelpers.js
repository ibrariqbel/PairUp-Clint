/**
 * API Response Utilities
 * Helper functions to handle API responses consistently across the app
 */

/**
 * Safely extracts an array from various API response formats
 * Handles common patterns:
 * - { data: { data: [...] } }
 * - { data: [...] }
 * - { data: { payload: [...] } }
 *
 * @param {Object} response - Axios response object
 * @returns {Array} - Extracted array or empty array if not found
 */
export const extractArray = (response) => {
  if (!response) return [];
  const data = response.data;
  if (!data) return [];

  // Handle { data: { data: [...] } } format (common in our API)
  if (data.data && Array.isArray(data.data)) return data.data;

  // Handle { data: [...] } format
  if (Array.isArray(data)) return data;

  // Handle { data: { payload: [...] } } format
  if (data.payload && Array.isArray(data.payload)) return data.payload;

  return [];
};

/**
 * Safely extracts a single object from API response
 *
 * @param {Object} response - Axios response object
 * @returns {Object|null} - Extracted object or null if not found
 */
export const extractObject = (response) => {
  if (!response) return null;
  const data = response.data;
  if (!data) return null;

  // Handle { data: { data: {...} } } format
  if (data.data && typeof data.data === 'object' && !Array.isArray(data.data)) {
    return data.data;
  }

  // Handle { data: {...} } format (where data is not an array)
  if (typeof data === 'object' && !Array.isArray(data)) {
    // Check if it's a wrapper object with message/success fields
    if (data.message !== undefined || data.success !== undefined) {
      return data.data || data.payload || data;
    }
    return data;
  }

  return null;
};

/**
 * Checks if API response indicates success
 *
 * @param {Object} response - Axios response object
 * @returns {boolean} - True if successful
 */
export const isSuccessResponse = (response) => {
  if (!response) return false;
  const data = response.data;
  if (!data) return false;

  // Check for explicit success field
  if (data.success !== undefined) return data.success === true;

  // Check for status code in response
  if (response.status >= 200 && response.status < 300) return true;

  return false;
};

/**
 * Extracts error message from API error response
 *
 * @param {Error} error - Axios error object
 * @param {string} defaultMessage - Default message if none found
 * @returns {string} - Error message
 */
export const extractErrorMessage = (error, defaultMessage = 'An error occurred') => {
  if (!error) return defaultMessage;

  // Check for response error message
  if (error.response?.data?.message) return error.response.data.message;
  if (error.response?.data?.error) return error.response.data.error;

  // Check for error message directly
  if (error.message) return error.message;

  return defaultMessage;
};

export default {
  extractArray,
  extractObject,
  isSuccessResponse,
  extractErrorMessage,
};
