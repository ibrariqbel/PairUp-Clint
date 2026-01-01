import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store';
import { FaBars, FaTimes, FaHome, FaUsers, FaUserCog, FaUser, FaSignOutAlt } from 'react-icons/fa';
import './AdminLayout.css';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const {
    auth: { user, logout },
  } = useStore();
  const navigate = useNavigate();

  const isSuperAdmin = user?.role === 'super admin';
  const isAdmin = user?.role === 'admin' || isSuperAdmin;

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (!isAdmin) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          You don't have permission to access the admin panel.
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      {/* Mobile Header */}
      <header className="admin-mobile-header d-lg-none">
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          {isSidebarOpen ? <FaTimes /> : <FaBars />}
        </button>
        <h1 className="admin-logo">Admin Panel</h1>
      </header>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="admin-brand">
          <h2>Pair Up</h2>
          <p>Admin Panel</p>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">{user?.username?.charAt(0).toUpperCase() || 'A'}</div>
          <div className="admin-info">
            <h4>{user?.username || 'Admin'}</h4>
            <span className="badge bg-primary">{user?.role || 'Admin'}</span>
          </div>
        </div>

        <nav className="admin-nav">
          <ul>
            <li>
              <Link to="/admin" onClick={() => setIsSidebarOpen(false)}>
                <FaHome className="nav-icon" />
                <span>Dashboard</span>
              </Link>
            </li>

            {isSuperAdmin && (
              <li>
                <Link to="/admin/admins" onClick={() => setIsSidebarOpen(false)}>
                  <FaUserCog className="nav-icon" />
                  <span>Admins</span>
                </Link>
              </li>
            )}

            <li>
              <Link
                to={isSuperAdmin ? '/admin/users' : '/admin/my-users'}
                onClick={() => setIsSidebarOpen(false)}
              >
                <FaUsers className="nav-icon" />
                <span>{isSuperAdmin ? 'All Users' : 'My Users'}</span>
              </Link>
            </li>

            <li>
              <Link to="/admin/profile" onClick={() => setIsSidebarOpen(false)}>
                <FaUser className="nav-icon" />
                <span>Profile</span>
              </Link>
            </li>

            <li>
              <button className="logout-btn" onClick={handleLogout}>
                <FaSignOutAlt className="nav-icon" />
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
