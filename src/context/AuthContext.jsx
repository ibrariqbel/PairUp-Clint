import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

// Create Auth Context
const AuthContext = createContext();

// Custom hook to use Auth Context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is authenticated on mount
  useEffect(() => {
    checkAuth();
  }, []);

  // Check authentication status
  const checkAuth = async () => {
    try {
      setLoading(true);
      const response = await authAPI.getCurrentUser();
      setUser(response.data.payload || response.data.data || response.data);
      setError(null);
    } catch (error) {
      setUser(null);
      // Don't set error for initial auth check
      console.log('Not authenticated');
    } finally {
      setLoading(false);
    }
  };

  // Register new user
  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authAPI.register(userData);

      // After successful registration, you might want to auto-login
      // or redirect to login page
      return {
        success: true,
        message: response.data.message || 'Registration successful',
        data: response.data,
      };
    } catch (error) {
      const errorMessage = error.message || 'Registration failed';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Login user
  const login = async (credentials) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authAPI.login(credentials);

      // Set user data from response
      const userData =
        response.data.payload || response.data.data || response.data.user || response.data;
      setUser(userData);

      return {
        success: true,
        message: response.data.message || 'Login successful',
        data: userData,
      };
    } catch (error) {
      const errorMessage = error.message || 'Login failed';
      setError(errorMessage);
      setUser(null);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const logout = async () => {
    try {
      setLoading(true);
      await authAPI.logout();
      setUser(null);
      setError(null);
      return {
        success: true,
        message: 'Logout successful',
      };
    } catch (error) {
      // Even if API call fails, clear local user state
      setUser(null);
      const errorMessage = error.message || 'Logout failed';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Update user data
  const updateUser = (userData) => {
    setUser((prevUser) => ({
      ...prevUser,
      ...userData,
    }));
  };

  // Forgot password
  const forgotPassword = async (email) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authAPI.forgotPassword(email);
      return {
        success: true,
        message: response.data.message || 'Password reset email sent',
      };
    } catch (error) {
      const errorMessage = error.message || 'Failed to send reset email';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Reset password (authenticated user)
  const resetPassword = async (passwords) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authAPI.resetPassword(passwords);
      return {
        success: true,
        message: response.data.message || 'Password reset successful',
      };
    } catch (error) {
      const errorMessage = error.message || 'Password reset failed';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Reset password with token
  const resetPasswordWithToken = async (token, passwords) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authAPI.resetPasswordWithToken(token, passwords);
      return {
        success: true,
        message: response.data.message || 'Password reset successful',
      };
    } catch (error) {
      const errorMessage = error.message || 'Password reset failed';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Upload profile picture
  const uploadProfilePicture = async (file) => {
    try {
      setLoading(true);
      setError(null);

      const formData = new FormData();
      formData.append('image', file);

      const response = await authAPI.uploadProfilePicture(formData);

      // Update user with new profile picture
      const responseData = response.data.payload || response.data.data;
      if (responseData) {
        updateUser({ profilePicture: responseData.profilePicture });
      }

      return {
        success: true,
        message: response.data.message || 'Profile picture uploaded',
        data: responseData,
      };
    } catch (error) {
      const errorMessage = error.message || 'Failed to upload profile picture';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Delete account
  const deleteAccount = async (password) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authAPI.deleteAccount(password);

      // Clear user data after successful deletion
      setUser(null);

      return {
        success: true,
        message: response.data.message || 'Account deleted successfully',
      };
    } catch (error) {
      const errorMessage = error.message || 'Failed to delete account';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Check if user is authenticated
  const isAuthenticated = !!user;

  // Check if user has specific role
  const hasRole = (role) => {
    if (!user) return false;
    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    return user.role === role;
  };

  // Check if user is admin
  const isAdmin = () => hasRole(['admin', 'super admin']);

  // Check if user is super admin
  const isSuperAdmin = () => hasRole('super admin');

  // Context value
  const value = {
    user,
    loading,
    error,
    isAuthenticated,
    register,
    login,
    logout,
    updateUser,
    forgotPassword,
    resetPassword,
    resetPasswordWithToken,
    uploadProfilePicture,
    deleteAccount,
    checkAuth,
    hasRole,
    isAdmin,
    isSuperAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
