import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/Store';
import UserService from '../../../services/UserService';

const UsersList = ({ isAdminView = false }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const isSuperAdmin = user?.role === 'super admin';
  const currentAdminId = user?._id;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        let data;

        if (isAdminView && !isSuperAdmin) {
          // For admin viewing their business users
          // This assumes you have an endpoint to get users by adminId
          const response = await UserService.getUsersByAdmin(currentAdminId);
          data = response.data;
        } else if (isSuperAdmin) {
          // For super admin viewing all users
          const response = await UserService.getAllUsers();
          data = response.data;
        }

        setUsers(data || []);
      } catch (err) {
        setError('Failed to fetch users');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [isAdminView, isSuperAdmin, currentAdminId]);

  const handleEdit = (userId) => {
    navigate(`/admin/users/edit/${userId}`);
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await UserService.deleteUser(userId);
        setUsers(users.filter((user) => user._id !== userId));
      } catch (err) {
        console.error('Error deleting user:', err);
        setError('Failed to delete user');
      }
    }
  };

  const handleCreateUser = () => {
    navigate('/admin/users/new');
  };

  if (loading) {
    return <div className="d-flex justify-content-center my-5">Loading...</div>;
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>{isAdminView ? 'Business Users' : 'All Users'}</h2>
        {!isAdminView && isSuperAdmin && (
          <button className="btn btn-primary" onClick={() => navigate('/admin/admins/new')}>
            Add New Admin
          </button>
        )}
        {isAdminView && (
          <button className="btn btn-primary" onClick={handleCreateUser}>
            Add New User
          </button>
        )}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.phoneNumber}</td>
                  <td>
                    <span
                      className={`badge ${
                        user.role === 'super admin'
                          ? 'bg-danger'
                          : user.role === 'admin'
                            ? 'bg-primary'
                            : 'bg-secondary'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        user.accountStatus === 'Active'
                          ? 'bg-success'
                          : user.accountStatus === 'Inactive'
                            ? 'bg-warning'
                            : 'bg-secondary'
                      }`}
                    >
                      {user.accountStatus}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-info me-2"
                      onClick={() => handleEdit(user._id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(user._id)}
                      disabled={user.role === 'super admin' && user._id !== currentAdminId}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersList;
