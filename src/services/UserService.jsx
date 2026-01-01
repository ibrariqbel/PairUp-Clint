import api from './api';

const UserService = {
  // ==========================================
  // Authentication
  // ==========================================

  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} - Response data
   */
  register: async (userData) => {
    try {
      const response = await api.post('/user/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Login user with email/phone and password
   * @param {Object} credentials - Login credentials
   * @param {string} [credentials.email] - User's email
   * @param {string} [credentials.phoneNumber] - User's phone number
   * @param {string} credentials.password - User's password
   * @returns {Promise<Object>} - User data and token
   */
  login: async ({ email, phoneNumber, password }) => {
    try {
      const response = await api.post('/user/login', { email, phoneNumber, password });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Logout the current user
   * @returns {Promise<Object>} - Success message
   */
  logout: async () => {
    try {
      const response = await api.post('/user/logout');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get current authenticated user's data
   * @returns {Promise<Object>} - Current user data
   */
  getCurrentUser: async () => {
    try {
      const response = await api.get('/user/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // ==========================================
  // Password Management
  // ==========================================

  /**
   * Request password reset link
   * @param {string} email - User's email
   * @returns {Promise<Object>} - Success message
   */
  forgotPassword: async (email) => {
    try {
      const response = await api.post('/user/forgot', { email });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Reset password with token (from email link)
   * @param {string} token - Password reset token
   * @param {Object} passwords - New password and confirmation
   * @param {string} passwords.password - New password
   * @param {string} passwords.confirmPassword - Confirm new password
   * @returns {Promise<Object>} - Success message
   */
  resetPasswordWithToken: async (token, { password, confirmPassword }) => {
    try {
      const response = await api.post(`/user/password/reset/${token}`, {
        newPass: password,
        confirmPass: confirmPassword,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Change password (authenticated user)
   * @param {Object} passwords - Current and new passwords
   * @param {string} passwords.currentPassword - Current password
   * @param {string} passwords.newPassword - New password
   * @param {string} passwords.confirmPassword - Confirm new password
   * @returns {Promise<Object>} - Success message
   */
  changePassword: async ({ currentPassword, newPassword, confirmPassword }) => {
    try {
      const response = await api.post('/user/password/reset', {
        newPass: newPassword,
        confirmPass: confirmPassword,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // ==========================================
  // Profile Management
  // ==========================================

  /**
   * Update user profile
   * @param {Object} profileData - Profile data to update
   * @returns {Promise<Object>} - Updated user data
   */
  updateProfile: async (profileData) => {
    try {
      const response = await api.put('/profile/update/:profileId', profileData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Upload profile picture
   * @param {FormData} formData - Image file in FormData format
   * @returns {Promise<Object>} - Updated user data with new image URL
   */
  uploadProfilePicture: async (formData) => {
    try {
      const response = await api.post('/user/upload/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Delete user account
   * @param {string} password - Current password for verification
   * @returns {Promise<Object>} - Success message
   */
  deleteAccount: async (password) => {
    try {
      const response = await api.delete('/user/delete', { data: { password } });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // ==========================================
  // Admin Only - User Management
  // ==========================================

  /**
   * Get all users (Admin only)
   * @param {Object} [filters] - Optional filters
   * @param {string} [filters.role] - Filter by user role
   * @param {string} [filters.status] - Filter by account status
   * @returns {Promise<Array>} - List of users
   */
  getAllUsers: async (filters = {}) => {
    try {
      const response = await api.get('/user/getAllUser', { params: filters });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get user by ID (Admin only)
   * @param {string} userId - User ID
   * @returns {Promise<Object>} - User data
   */
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/user/getbyid/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Update user role (Super Admin only)
   * @param {string} userId - User ID
   * @param {string} role - New role ('super admin', 'admin', 'customer')
   * @returns {Promise<Object>} - Updated user data
   */
  updateUserRole: async (userId, role) => {
    try {
      const response = await api.put(`/admin/user/${userId}/role`, { role });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Update user status (Admin/Super Admin only)
   * @param {string} userId - User ID
   * @param {string} status - New status ('Active', 'Inactive', 'Suspended')
   * @returns {Promise<Object>} - Updated user data
   */
  updateUserStatus: async (userId, status) => {
    try {
      const response = await api.put(`/admin/user/${userId}/status`, { accountStatus: status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Delete user (Admin/Super Admin only)
   * @param {string} userId - User ID to delete
   * @returns {Promise<Object>} - Success message
   */
  deleteUser: async (userId) => {
    try {
      const response = await api.delete('/user/delete', { data: { userId } });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default UserService;
