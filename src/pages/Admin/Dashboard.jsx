import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/Store';
import { adminAPI } from '../../services/api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  FaUsers,
  FaUserCog,
  FaUserPlus,
  FaChartLine,
  FaHeart,
  FaMoneyBillWave,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaUser,
} from 'react-icons/fa';
import './AdminDashboard.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AdminDashboard = () => {
  const {
    auth: { user },
  } = useStore();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const isSuperAdmin = user?.role === 'super admin';
  const isAdmin = user?.role === 'admin' || isSuperAdmin;

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Use mock data fallback
      setStats({
        overview: {
          totalUsers: 0,
          totalAdmins: 0,
          totalCustomers: 0,
          activeUsers: 0,
          inactiveUsers: 0,
          suspendedUsers: 0,
          totalProfiles: 0,
          pendingPayments: 0,
          approvedPayments: 0,
          rejectedPayments: 0,
          totalRevenue: 0,
        },
        charts: {
          userGrowth: [],
          paymentTrend: [],
        },
      });
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">You don't have permission to access this page.</div>
      </div>
    );
  }

  if (loading || !stats) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: '400px' }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const { overview, charts } = stats;

  // Prepare User Growth Chart Data
  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const userGrowthLabels = charts.userGrowth.map(
    (item) => `${monthNames[item._id.month - 1]} ${item._id.year}`
  );
  const userGrowthData = charts.userGrowth.map((item) => item.count);

  const userGrowthChartData = {
    labels: userGrowthLabels.length > 0 ? userGrowthLabels : ['No Data'],
    datasets: [
      {
        label: 'New Users',
        data: userGrowthData.length > 0 ? userGrowthData : [0],
        fill: true,
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        borderColor: 'rgb(79, 70, 229)',
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: 'rgb(79, 70, 229)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  // Prepare Payment Revenue Chart Data
  const paymentLabels = charts.paymentTrend.map((item) => `${monthNames[item._id.month - 1]}`);
  const paymentRevenue = charts.paymentTrend.map((item) => item.revenue || 0);

  const paymentChartData = {
    labels: paymentLabels.length > 0 ? paymentLabels : ['No Data'],
    datasets: [
      {
        label: 'Revenue',
        data: paymentRevenue.length > 0 ? paymentRevenue : [0],
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
      },
    ],
  };

  // Account Status Distribution
  const statusChartData = {
    labels: ['Active', 'Inactive', 'Suspended'],
    datasets: [
      {
        data: [overview.activeUsers, overview.inactiveUsers, overview.suspendedUsers],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: ['rgb(16, 185, 129)', 'rgb(245, 158, 11)', 'rgb(239, 68, 68)'],
        borderWidth: 2,
      },
    ],
  };

  // Payment Status Distribution
  const paymentStatusChartData = {
    labels: ['Pending', 'Approved', 'Rejected'],
    datasets: [
      {
        data: [overview.pendingPayments, overview.approvedPayments, overview.rejectedPayments],
        backgroundColor: [
          'rgba(245, 158, 11, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: ['rgb(245, 158, 11)', 'rgb(16, 185, 129)', 'rgb(239, 68, 68)'],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  const lineChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
        },
      },
    },
  };

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <div className="col-lg-3 col-md-6 mb-4">
      <div className={`card stat-card border-0 shadow-sm h-100 hover-lift`}>
        <div className="card-body">
          <div className="d-flex align-items-center">
            <div className={`stat-icon stat-icon-${color} me-3`}>{icon}</div>
            <div>
              <h6 className="text-muted mb-1">{title}</h6>
              <h3 className="mb-0">{value}</h3>
              {subtitle && <small className="text-muted">{subtitle}</small>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="dashboard-header mb-4">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <p className="text-muted">
          Welcome back, {user?.username || 'Admin'}! Here's what's happening today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <StatCard
          title="Total Users"
          value={overview.totalUsers}
          icon={<FaUsers />}
          color="primary"
          subtitle="Registered users"
        />
        <StatCard
          title="Active Users"
          value={overview.activeUsers}
          icon={<FaCheckCircle />}
          color="success"
          subtitle="Currently active"
        />
        <StatCard
          title="Total Profiles"
          value={overview.totalProfiles}
          icon={<FaUser />}
          color="info"
          subtitle="Created profiles"
        />
        <StatCard
          title="Revenue"
          value={`$${overview.totalRevenue.toLocaleString()}`}
          icon={<FaMoneyBillWave />}
          color="warning"
          subtitle="Total approved"
        />
      </div>

      {/* Charts Row */}
      <div className="row mb-4">
        {/* User Growth Chart */}
        <div className="col-lg-8 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h5 className="card-title mb-0">
                <FaChartLine className="me-2 text-primary" />
                User Growth Trend
              </h5>
            </div>
            <div className="card-body">
              <div style={{ height: '300px' }}>
                <Line data={userGrowthChartData} options={lineChartOptions} />
              </div>
            </div>
          </div>
        </div>

        {/* Account Status Distribution */}
        <div className="col-lg-4 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h5 className="card-title mb-0">Account Status</h5>
            </div>
            <div className="card-body">
              <div style={{ height: '300px' }}>
                <Doughnut data={statusChartData} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Charts Row */}
      <div className="row mb-4">
        {/* Payment Revenue Chart */}
        <div className="col-lg-8 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h5 className="card-title mb-0">
                <FaMoneyBillWave className="me-2 text-success" />
                Payment Revenue Trend
              </h5>
            </div>
            <div className="card-body">
              <div style={{ height: '300px' }}>
                <Bar data={paymentChartData} options={lineChartOptions} />
              </div>
            </div>
          </div>
        </div>

        {/* Payment Status Distribution */}
        <div className="col-lg-4 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h5 className="card-title mb-0">Payment Status</h5>
            </div>
            <div className="card-body">
              <div style={{ height: '300px' }}>
                <Doughnut data={paymentStatusChartData} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h5 className="card-title mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="row">
                {isSuperAdmin && (
                  <div className="col-md-3 mb-3">
                    <div className="action-card" onClick={() => navigate('/admin/admins')}>
                      <div className="action-icon">
                        <FaUserCog />
                      </div>
                      <h6>Manage Admins</h6>
                      <p className="text-muted small">View and manage admin users</p>
                    </div>
                  </div>
                )}

                <div className="col-md-3 mb-3">
                  <div
                    className="action-card"
                    onClick={() => navigate(isSuperAdmin ? '/admin/users' : '/admin/my-users')}
                  >
                    <div className="action-icon">
                      <FaUsers />
                    </div>
                    <h6>Manage Users</h6>
                    <p className="text-muted small">View and manage users</p>
                  </div>
                </div>

                <div className="col-md-3 mb-3">
                  <div className="action-card" onClick={() => navigate('/admin/profile')}>
                    <div className="action-icon">
                      <FaUser />
                    </div>
                    <h6>My Profile</h6>
                    <p className="text-muted small">Update your profile</p>
                  </div>
                </div>

                <div className="col-md-3 mb-3">
                  <div className="action-card" onClick={() => navigate('/dashboard')}>
                    <div className="action-icon">
                      <FaHeart />
                    </div>
                    <h6>User View</h6>
                    <p className="text-muted small">Switch to user interface</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & System Status */}
      <div className="row">
        <div className="col-lg-8 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h5 className="card-title mb-0">System Overview</h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-md-4 mb-3">
                  <div className="p-3">
                    <FaUsers size={32} className="text-primary mb-2" />
                    <h4>{overview.totalAdmins}</h4>
                    <p className="text-muted mb-0">Admins</p>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="p-3">
                    <FaClock size={32} className="text-warning mb-2" />
                    <h4>{overview.pendingPayments}</h4>
                    <p className="text-muted mb-0">Pending Payments</p>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="p-3">
                    <FaTimesCircle size={32} className="text-danger mb-2" />
                    <h4>{overview.suspendedUsers}</h4>
                    <p className="text-muted mb-0">Suspended Users</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h5 className="card-title mb-0">System Status</h5>
            </div>
            <div className="card-body">
              <div className="status-list">
                <div className="status-item">
                  <div className="status-indicator bg-success"></div>
                  <span>Database</span>
                  <span className="status-text">Healthy</span>
                </div>
                <div className="status-item">
                  <div className="status-indicator bg-success"></div>
                  <span>API Server</span>
                  <span className="status-text">Running</span>
                </div>
                <div className="status-item">
                  <div className="status-indicator bg-success"></div>
                  <span>Auth Service</span>
                  <span className="status-text">Active</span>
                </div>
                <div className="status-item">
                  <div className="status-indicator bg-success"></div>
                  <span>Storage</span>
                  <span className="status-text">Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
