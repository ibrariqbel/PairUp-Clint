import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaUserPlus } from 'react-icons/fa';
import { useAuth } from '../../../context/Store';
import UserService from '../../../services/UserService';

const AdminsList = () => {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const response = await UserService.getAdmins();
        setAdmins(response.data);
      } catch (err) {
        setError('Failed to fetch admins');
        console.error('Error fetching admins:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this admin?')) {
      try {
        await UserService.deleteUser(id);
        setAdmins(admins.filter((admin) => admin._id !== id));
      } catch (err) {
        setError('Failed to delete admin');
        console.error('Error deleting admin:', err);
      }
    }
  };

  if (loading) {
    return <div className="text-center my-5">Loading admins...</div>;
  }

  return (
    <div className="admin-card">
      <div className="card-header">
        <h3>Admin Users</h3>
        <Link to="/admin/admins/new" className="btn btn-primary btn-sm">
          <FaUserPlus className="me-1" /> Add Admin
        </Link>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.length > 0 ? (
                admins.map((admin) => (
                  <tr key={admin._id}>
                    <td>{admin.username}</td>
                    <td>{admin.email}</td>
                    <td>
                      <span
                        className={`badge ${admin.role === 'super admin' ? 'bg-warning' : 'bg-primary'}`}
                      >
                        {admin.role}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${admin.status === 'active' ? 'bg-success' : 'bg-secondary'}`}
                      >
                        {admin.status}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <Link
                          to={`/admin/admins/edit/${admin._id}`}
                          className="btn btn-outline-primary"
                        >
                          <FaEdit />
                        </Link>
                        {user._id !== admin._id && (
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => handleDelete(admin._id)}
                            disabled={admin.role === 'super admin'}
                          >
                            <FaTrash />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4">
                    No admins found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminsList;
