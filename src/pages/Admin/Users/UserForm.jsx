import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import UserService from '../../../services/UserService';

const UserForm = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();

  const isSuperAdmin = currentUser?.role === 'super admin';
  const isAdmin = currentUser?.role === 'admin' || isSuperAdmin;

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phoneNumber: '',
    role: 'user',
    password: '',
    confirmPassword: '',
    accountStatus: 'Active',
    adminId: isSuperAdmin ? '' : currentUser?._id,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (isEditMode) {
      const fetchUser = async () => {
        try {
          setLoading(true);
          const response = await UserService.getUserById(id);
          const userData = response.data;
          setFormData({
            username: userData.username,
            email: userData.email,
            phoneNumber: userData.phoneNumber,
            role: userData.role,
            accountStatus: userData.accountStatus || 'Active',
            password: '',
            confirmPassword: '',
            adminId: userData.adminId || (isSuperAdmin ? '' : currentUser?._id),
          });
        } catch (err) {
          setError('Failed to fetch user data');
          console.error('Error fetching user:', err);
        } finally {
          setLoading(false);
        }
      };

      fetchUser();
    }
  }, [id, isEditMode, isSuperAdmin, currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.username.trim()) {
      setError('Username is required');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!formData.phoneNumber.trim()) {
      setError('Phone number is required');
      return false;
    }
    if (!isEditMode && !formData.password) {
      setError('Password is required');
      return false;
    }
    if (formData.password && formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) return;

    try {
      setLoading(true);
      const userData = { ...formData };

      // Don't send password if it's empty (in case of edit mode)
      if (!userData.password) {
        delete userData.password;
        delete userData.confirmPassword;
      }

      if (isEditMode) {
        await UserService.updateUser(id, userData);
        setSuccess('User updated successfully');
      } else {
        await UserService.createUser(userData);
        setSuccess('User created successfully');
        // Reset form after successful creation
        setFormData({
          username: '',
          email: '',
          phoneNumber: '',
          role: 'user',
          password: '',
          confirmPassword: '',
          accountStatus: 'Active',
          adminId: isSuperAdmin ? '' : currentUser?._id,
        });
      }

      // Redirect after a short delay
      setTimeout(() => {
        navigate(isSuperAdmin ? '/admin/users' : '/admin/my-users');
      }, 1500);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'An error occurred';
      setError(errorMsg);
      console.error('Error saving user:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditMode) {
    return <div className="d-flex justify-content-center my-5">Loading user data...</div>;
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h2 className="h5 mb-0">{isEditMode ? 'Edit User' : 'Add New User'}</h2>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="phoneNumber" className="form-label">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                  />
                </div>

                {isSuperAdmin && (
                  <div className="mb-3">
                    <label htmlFor="role" className="form-label">
                      Role
                    </label>
                    <select
                      className="form-select"
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                      <option value="super admin">Super Admin</option>
                    </select>
                  </div>
                )}

                {!isEditMode && (
                  <>
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">
                        Password
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required={!isEditMode}
                        minLength="6"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="confirmPassword" className="form-label">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required={!isEditMode}
                      />
                    </div>
                  </>
                )}

                <div className="mb-3">
                  <label htmlFor="accountStatus" className="form-label">
                    Account Status
                  </label>
                  <select
                    className="form-select"
                    id="accountStatus"
                    name="accountStatus"
                    value={formData.accountStatus}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>

                {isSuperAdmin && (
                  <div className="mb-3">
                    <label htmlFor="adminId" className="form-label">
                      Managed By Admin
                    </label>
                    <select
                      className="form-select"
                      id="adminId"
                      name="adminId"
                      value={formData.adminId || ''}
                      onChange={handleChange}
                    >
                      <option value="">No Admin (Super Admin Only)</option>
                      {/* You would typically fetch and map through admins here */}
                    </select>
                  </div>
                )}

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate(-1)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : isEditMode ? 'Update User' : 'Create User'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserForm;
