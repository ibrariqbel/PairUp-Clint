import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI, profileAPI, lookupAPI } from '../services/api';

// Create Store Context
const StoreContext = createContext();

// Custom hook to use Store
export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};

// Backward compatibility hook
export const useAuth = () => {
  const { auth } = useStore();
  return auth;
};

// Store Provider Component
export const StoreProvider = ({ children }) => {
  // --- Auth State ---
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // --- Profile State ---
  const [currentProfile, setCurrentProfile] = useState(null);
  const [allProfiles, setAllProfiles] = useState([]);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState(null);

  // --- Lookup State ---
  const [lookups, setLookups] = useState({
    maritalStatuses: [],
    religions: [],
    communities: [],
    motherTongues: [],
    countries: [],
    cities: [],
    educationLevels: [],
    professions: [],
  });
  const [lookupsLoaded, setLookupsLoaded] = useState(false);

  // --- Initial Auth Check ---
  useEffect(() => {
    checkAuth();
  }, []);

  // --- Auth Actions ---
  const checkAuth = async () => {
    try {
      setAuthLoading(true);
      const response = await authAPI.getCurrentUser();
      const userData =
        response.data.payload || response.data.data || response.data.user || response.data;
      setUser(userData);
      setAuthError(null);

      // If user has profiles, fetch all of them
      if (userData.profiles && userData.profiles.length > 0) {
        fetchAllProfiles(userData._id);
      }
    } catch (error) {
      setUser(null);
      console.log('Not authenticated');
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setAuthLoading(true);
      setAuthError(null);
      const response = await authAPI.register(userData);
      return {
        success: true,
        message: response.data.message || 'Registration successful',
        data: response.data,
      };
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed';
      setAuthError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setAuthLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      setAuthLoading(true);
      setAuthError(null);
      const response = await authAPI.login(credentials);

      const userData =
        response.data.payload || response.data.data || response.data.user || response.data;
      setUser(userData);

      if (userData.profiles && userData.profiles.length > 0) {
        fetchAllProfiles(userData._id);
      }

      return {
        success: true,
        message: response.data.message || 'Login successful',
        data: userData,
      };
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      setAuthError(errorMessage);
      setUser(null);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    try {
      setAuthLoading(true);
      await authAPI.logout();
      setUser(null);
      setCurrentProfile(null);
      setAuthError(null);
      return { success: true, message: 'Logout successful' };
    } catch (error) {
      setUser(null);
      const errorMessage = error.response?.data?.message || error.message || 'Logout failed';
      setAuthError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setAuthLoading(false);
    }
  };

  // --- Profile Actions ---
  const fetchAllProfiles = async (userId) => {
    try {
      setProfileLoading(true);
      const response = await profileAPI.getAllProfiles();
      const allProfilesData = response.data.payload || response.data.data || response.data || [];

      // Filter profiles belonging to the current user
      const userProfiles = allProfilesData.filter(
        (profile) => profile.userID && profile.userID._id === userId
      );

      setAllProfiles(userProfiles);

      // Set first profile as current if none selected
      if (userProfiles.length > 0 && !currentProfile) {
        setCurrentProfile(userProfiles[0]);
      }

      setProfileError(null);
    } catch (error) {
      console.error('Error fetching profiles:', error);
      setProfileError('Failed to fetch profiles');
    } finally {
      setProfileLoading(false);
    }
  };

  const fetchProfile = async (profileId) => {
    try {
      setProfileLoading(true);
      const response = await profileAPI.getProfileById(profileId);
      setCurrentProfile(response.data.payload || response.data.data);
      setProfileError(null);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setProfileError('Failed to fetch profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const updateProfile = async (profileId, profileData) => {
    try {
      setProfileLoading(true);
      const response = await profileAPI.updateProfile(profileId, profileData);
      setCurrentProfile(response.data.payload || response.data.data);
      return { success: true, data: response.data.payload || response.data.data };
    } catch (error) {
      const msg = error.response?.data?.message || 'Update failed';
      setProfileError(msg);
      return { success: false, message: msg };
    } finally {
      setProfileLoading(false);
    }
  };

  const createProfile = async (profileData) => {
    try {
      setProfileLoading(true);
      const response = await profileAPI.createProfile(profileData);

      // Refresh all profiles after creating new one
      if (user) {
        await fetchAllProfiles(user._id);
      }

      return { success: true, data: response.data.payload || response.data.data };
    } catch (error) {
      const msg = error.response?.data?.message || 'Creation failed';
      setProfileError(msg);
      return { success: false, message: msg };
    } finally {
      setProfileLoading(false);
    }
  };

  const deleteProfile = async (profileId) => {
    try {
      setProfileLoading(true);
      await profileAPI.deleteProfile(profileId);

      // Refresh all profiles after deletion
      if (user) {
        await fetchAllProfiles(user._id);
      }

      // Clear current profile if it was the deleted one
      if (currentProfile && currentProfile._id === profileId) {
        setCurrentProfile(allProfiles.length > 1 ? allProfiles[0] : null);
      }

      return { success: true };
    } catch (error) {
      const msg = error.response?.data?.message || 'Deletion failed';
      setProfileError(msg);
      return { success: false, message: msg };
    } finally {
      setProfileLoading(false);
    }
  };

  const switchProfile = async (profileId) => {
    try {
      setProfileLoading(true);
      await fetchProfile(profileId);
      return { success: true };
    } catch (error) {
      const msg = error.response?.data?.message || 'Profile switch failed';
      setProfileError(msg);
      return { success: false, message: msg };
    } finally {
      setProfileLoading(false);
    }
  };

  // --- Lookup Actions ---
  const fetchLookups = async () => {
    if (lookupsLoaded) return; // Don't fetch if already loaded

    try {
      const [
        maritalRes,
        religionRes,
        communityRes,
        tongueRes,
        countryRes,
        cityRes,
        eduRes,
        profRes,
      ] = await Promise.all([
        lookupAPI.getMaritalStatuses(),
        lookupAPI.getReligions(),
        lookupAPI.getCommunities(),
        lookupAPI.getMotherTongues(),
        lookupAPI.getCountries(),
        lookupAPI.getCities(),
        lookupAPI.getEducationLevels(),
        lookupAPI.getProfessions(),
      ]);

      setLookups({
        maritalStatuses: maritalRes.data.data || [],
        religions: religionRes.data.data || [],
        communities: communityRes.data.data || [],
        motherTongues: tongueRes.data.data || [],
        countries: countryRes.data.data || [],
        cities: cityRes.data.data || [],
        educationLevels: eduRes.data.data || [],
        professions: profRes.data.data || [],
      });
      setLookupsLoaded(true);
    } catch (err) {
      console.error('Error fetching lookup data:', err);
    }
  };

  // --- Helper Functions ---
  const isAuthenticated = !!user;
  const isAdmin = () => user?.role === 'admin' || user?.role === 'super admin';
  const isSuperAdmin = () => user?.role === 'super admin';

  // --- Context Value ---
  const value = {
    // Auth
    auth: {
      user,
      loading: authLoading,
      error: authError,
      isAuthenticated,
      register,
      login,
      logout,
      checkAuth,
      isAdmin,
      isSuperAdmin,
    },
    // Profile
    profile: {
      current: currentProfile,
      all: allProfiles,
      loading: profileLoading,
      error: profileError,
      fetch: fetchProfile,
      fetchAll: fetchAllProfiles,
      update: updateProfile,
      create: createProfile,
      delete: deleteProfile,
      switch: switchProfile,
    },
    // Lookups
    lookups: {
      data: lookups,
      loaded: lookupsLoaded,
      fetch: fetchLookups,
    },
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export default StoreContext;
