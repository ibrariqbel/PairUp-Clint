import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaSave } from 'react-icons/fa';
import { useAuth } from '../../../context/AuthContext';
import UserService from '../../../services/UserService';

const AdminForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phoneNumber: '',
    role: 'admin',
    status: 'active',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode) {
      const fetchAdmin = async () => {
        try {
          const response = await UserService.getUserById(id);
          const { password, ...adminData } = response.data;
          setFormData(adminData);
        } catch (err) {
          setError('Failed to load admin data');
          console.error('Error fetching admin:', err);
        }
      };
      fetchAdmin();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password && formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      const adminData = { ...formData };

      // Don't send confirmPassword to the server
      delete adminData.confirmPassword;

      // If in edit mode and password is empty, remove it from the data
      if (isEditMode && !adminData.password) {
        delete adminData.password;
      }

      if (isEditMode) {
        await UserService.updateUser(id, adminData);
      } else {
        await UserService.createAdmin(adminData);
      }

      navigate('/admin/admins');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
      console.error('Error saving admin:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h3>{isEditMode ? 'Edit Admin' : 'Add New Admin'}</h3>
        <Link to="/admin/admins" className="btn btn-outline-secondary btn-sm">
          <FaArrowLeft className="me-1" /> Back to List
        </Link>
      </div>

      <div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-group mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isEditMode}
                />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  className="form-control"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-group mb-3">
                <label className="form-label">Role</label>
                <select
                  name="role"
                  className="form-select"
                  value={formData.role}
                  onChange={handleChange}
                  disabled={!isEditMode || user.role !== 'super admin'}
                >
                  <option value="admin">Admin</option>
                  {user.role === 'super admin' && <option value="super admin">Super Admin</option>}
                </select>
              </div>
            </div>
          </div>

          {!isEditMode && (
            <div className="row">
              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    value={formData.password}
                    onChange={handleChange}
                    required={!isEditMode}
                    minLength="6"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    className="form-control"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required={!isEditMode}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="row">
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <button type="submit" className="btn btn-primary me-2" disabled={loading}>
              <FaSave className="me-1" />
              {loading ? 'Saving...' : 'Save Admin'}
            </button>
            <Link to="/admin/admins" className="btn btn-outline-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminForm;
