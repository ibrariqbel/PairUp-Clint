import axios from 'axios';

// API Base URL - Backend Server
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important for cookie-based authentication
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token or handling requests
api.interceptors.request.use(
  (config) => {
    // You can add custom headers here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling responses and errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      if (status === 401) {
        // Unauthorized - redirect to login
        console.error('Unauthorized access - please login');
      } else if (status === 403) {
        // Forbidden
        console.error('Access forbidden');
      } else if (status === 404) {
        console.error('Resource not found');
      } else if (status === 500) {
        console.error('Server error');
      }

      return Promise.reject(data || error.response);
    } else if (error.request) {
      // Request made but no response
      console.error('No response from server');
      return Promise.reject({ message: 'Network error - please check your connection' });
    } else {
      // Something else happened
      console.error('Error:', error.message);
      return Promise.reject(error);
    }
  }
);

// ==========================================
// Authentication API
// ==========================================
export const authAPI = {
  // Register new user
  register: (userData) => api.post('/user/register', userData),

  // Login user (email or phone)
  login: (credentials) => api.post('/user/login', credentials),

  // Logout user
  logout: () => api.post('/user/logout'),

  // Get current user
  getCurrentUser: () => api.get('/user/me'),

  // Forgot password
  forgotPassword: (email) => api.post('/user/forgot', { email }),

  // Reset password (authenticated)
  resetPassword: (passwords) => api.post('/user/password/reset', passwords),

  // Reset password with token
  resetPasswordWithToken: (token, passwords) =>
    api.post(`/user/password/reset/${token}`, passwords),

  // Delete user account
  deleteAccount: (password) => api.delete('/user/delete', { data: { password } }),

  // Upload user profile picture
  uploadProfilePicture: (formData) =>
    api.post('/user/upload/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// ==========================================
// Profile API
// ==========================================
export const profileAPI = {
  // Get all profiles
  getAllProfiles: () => api.get('/profile/getAll/profiles'),

  // Get current user's profiles
  getUserProfiles: () => api.get('/profile/getUserProfiles'),

  // Get profile by ID
  getProfileById: (profileId) => api.get(`/profile/getAll/profile/${profileId}`),

  // Create new profile
  createProfile: (profileData) => api.post('/profile/create', profileData),

  // Update profile
  updateProfile: (profileId, profileData) => api.put(`/profile/update/${profileId}`, profileData),

  // Delete profile
  deleteProfile: (profileId) => api.delete(`/profile/delete/${profileId}`),

  // Upload profile images
  uploadProfileImages: (profileId, formData) =>
    api.post(`/profile/upload/${profileId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// ==========================================
// Partner Preference API
// ==========================================
export const preferenceAPI = {
  // Create or update partner preference
  createOrUpdatePreference: (profileId, preferenceData) =>
    api.post(`/preference/${profileId}`, preferenceData),

  // Get partner preference
  getPreference: (profileId) => api.get(`/preference/${profileId}`),
};

// ==========================================
// Lookup Data API
// ==========================================
export const lookupAPI = {
  // Marital Status
  getMaritalStatuses: () => api.get('/maritalstatus/getAll'),
  createMaritalStatus: (data) => api.post('/maritalstatus/create', data),
  updateMaritalStatus: (id, data) => api.put(`/maritalstatus/update/${id}`, data),
  deleteMaritalStatus: (id) => api.delete(`/maritalstatus/delete/${id}`),

  // Countries
  getCountries: () => api.get('/country/getAll'),
  createCountry: (data) => api.post('/country/create', data),
  updateCountry: (id, data) => api.put(`/country/update/${id}`, data),
  deleteCountry: (id) => api.delete(`/country/delete/${id}`),

  // Religions
  getReligions: () => api.get('/religions/getAll'),
  createReligion: (data) => api.post('/religions/create', data),
  updateReligion: (id, data) => api.put(`/religions/update/${id}`, data),
  deleteReligion: (id) => api.delete(`/religions/delete/${id}`),

  // Professions
  getProfessions: () => api.get('/professions/getAll'),
  createProfession: (data) => api.post('/professions/create', data),
  updateProfession: (id, data) => api.put(`/professions/update/${id}`, data),
  deleteProfession: (id) => api.delete(`/professions/delete/${id}`),

  // Cities
  getCities: (countryId) =>
    countryId ? api.get(`/cities/getAll?countryId=${countryId}`) : api.get('/cities/getAll'),
  createCity: (data) => api.post('/cities/create', data),
  updateCity: (id, data) => api.put(`/cities/update/${id}`, data),
  deleteCity: (id) => api.delete(`/cities/delete/${id}`),

  // Communities
  getCommunities: () => api.get('/communities/getAll'),
  createCommunity: (data) => api.post('/communities/create', data),
  updateCommunity: (id, data) => api.put(`/communities/update/${id}`, data),
  deleteCommunity: (id) => api.delete(`/communities/delete/${id}`),

  // Mother Tongues
  getMotherTongues: () => api.get('/motherTongues/getAll'),
  createMotherTongue: (data) => api.post('/motherTongues/create', data),
  updateMotherTongue: (id, data) => api.put(`/motherTongues/update/${id}`, data),
  deleteMotherTongue: (id) => api.delete(`/motherTongues/delete/${id}`),

  // Education Levels
  getEducationLevels: () => api.get('/edu/getAll'),
  createEducationLevel: (data) => api.post('/edu/create', data),
  updateEducationLevel: (id, data) => api.put(`/edu/update/${id}`, data),
  deleteEducationLevel: (id) => api.delete(`/edu/delete/${id}`),
};

// ==========================================
// Payment API
// ==========================================
export const paymentAPI = {
  // Upload payment slip
  uploadPaymentSlip: (formData) =>
    api.post('/payment/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  // Get my payments
  getMyPayments: () => api.get('/payment/my-payments'),

  // Get all payments (Admin)
  getAllPayments: (status) => {
    const params = status ? { status } : {};
    return api.get('/payment/all', { params });
  },

  // Get payment by ID
  getPaymentById: (paymentId) => api.get(`/payment/${paymentId}`),

  // Approve payment (Admin)
  approvePayment: (paymentId, remarks) => api.put(`/payment/approve/${paymentId}`, { remarks }),

  // Reject payment (Admin)
  rejectPayment: (paymentId, remarks) => api.put(`/payment/reject/${paymentId}`, { remarks }),

  // Delete payment (Admin)
  deletePayment: (paymentId) => api.delete(`/payment/delete/${paymentId}`),
};

// ==========================================
// Partner Preference API
// ==========================================
export const partnerPreferenceAPI = {
  // Save or update partner preference (requires profileId)
  savePreference: (profileId, data) => api.post(`/preference/${profileId}`, data),

  // Get partner preference (requires profileId)
  getPreference: (profileId) => api.get(`/preference/${profileId}`),
};

// ==========================================
// Membership Plans API
// ==========================================
export const planAPI = {
  // Get all membership plans
  getAllPlans: () => api.get('/plans'),
};

// ==========================================
// Admin API
// ==========================================
export const adminAPI = {
  // Get all users (Super Admin)
  getAllUsers: () => api.get('/user/getAllUser'),

  // Get admin statistics
  getStats: () => api.get('/admin/stats'),

  // Update user role (Super Admin)
  updateUserRole: (userId, role) => api.put(`/admin/user/${userId}/role`, { role }),

  // Update user status (Admin/Super Admin)
  updateUserStatus: (userId, status) => api.put(`/admin/user/${userId}/status`, { status }),

  // Get user by ID
  getUserById: (userId) => api.get(`/user/getbyid/${userId}`),
};

// Export default api instance
export default api;
