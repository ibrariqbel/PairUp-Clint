// src/App.jsx
import React, { Suspense, lazy } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
  NavLink,
} from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faSearch } from '@fortawesome/free-solid-svg-icons';
import { StoreProvider, useAuth } from './context/Store';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import './layouts/DashboardLayout.css';

// Lazy load components
const LandingPage = lazy(() => import('./pages/LandingPage/LandingPage'));
const FindMatches = lazy(() => import('./pages/FindMatches'));
const SuccessStories = lazy(() => import('./pages/SuccessStories'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const Dashboard = lazy(() => import('./pages/User/Dashboard'));
const PartnerPreferences = lazy(() => import('./pages/User/PartnerPreferences'));
const MyProfile = lazy(() => import('./pages/User/MyProfile'));
const ViewProfiles = lazy(() => import('./pages/User/ViewProfiles'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/Auth/ResetPassword'));
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/Admin/Dashboard'));
const UsersList = lazy(() => import('./pages/Admin/Users/UsersList'));
// const UserForm = lazy(() => import('./pages/Admin/Users/UserForm'));
const AdminProfile = lazy(() => import('./pages/Admin/Profile/Profile'));
const AdminsList = lazy(() => import('./pages/Admin/Admins/AdminsList'));
// const AdminForm = lazy(() => import('./pages/Admin/Admins/AdminForm'));
const MembershipPlans = lazy(() => import('./pages/Membership/MembershipPlans'));
const Payment = lazy(() => import('./pages/Payment/Payment'));
const Messages = lazy(() => import('./pages/Messages/Messages'));
const Notifications = lazy(() => import('./pages/User/Notifications'));
const PrivacyPolicy = lazy(() => import('./pages/Legal/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/Legal/TermsOfService'));

// Protected Route Component
const ProtectedRoute = ({ requiredRole = null, redirectTo = '/login', children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to={redirectTo} state={{ from: window.location.pathname }} replace />;
  }

  // Check if requiredRole is an array or a single string
  if (requiredRole) {
    const rolesArray = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!rolesArray.includes(user.role)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return children || <Outlet />;
};

// RoleBasedRoute currently unused; keep commented for future use if needed
// const RoleBasedRoute = ({ roles = [], children }) => {
//   const { user } = useAuth();
//   if (!user || !roles.includes(user.role)) {
//     return <Navigate to="/unauthorized" replace />;
//   }
//   return children || <Outlet />;
// };

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h2>
            <p className="text-gray-700 mb-6">We're sorry, but an unexpected error occurred.</p>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Layout Components
const PublicLayout = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-grow">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const DashboardLayout = () => {
  const { user } = useAuth();

  const displayName = user?.fullName || user?.name || user?.username || 'User';

  return (
    <>
      {/* Top Navbar */}
      <Navbar />

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 70px)' }}>
        {/* Sidebar */}
        <aside
          style={{
            width: '250px',
            backgroundColor: 'white',
            boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #8B1538 0%, #A31D45 100%)',
              color: 'white',
            }}
          >
            <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>My Account</h2>
          </div>
          <nav style={{ padding: '1rem 0' }}>
            <NavLink
              to="/dashboard"
              end
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                color: isActive ? '#8B1538' : '#333',
                textDecoration: 'none',
                backgroundColor: isActive ? '#FFF0F3' : 'transparent',
                borderRight: isActive ? '4px solid #8B1538' : 'none',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              <FontAwesomeIcon icon={faHome} style={{ marginRight: '12px', color: '#8B1538' }} />
              Home
            </NavLink>
            <NavLink
              to="/dashboard/my-profile"
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                color: isActive ? '#8B1538' : '#333',
                textDecoration: 'none',
                backgroundColor: isActive ? '#FFF0F3' : 'transparent',
                borderRight: isActive ? '4px solid #8B1538' : 'none',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              <span style={{ marginRight: '12px' }}>👤</span>
              My Profile
            </NavLink>
            <NavLink
              to="/dashboard/find-matches"
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                color: isActive ? '#8B1538' : '#333',
                textDecoration: 'none',
                backgroundColor: isActive ? '#FFF0F3' : 'transparent',
                borderRight: isActive ? '4px solid #8B1538' : 'none',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              <FontAwesomeIcon icon={faSearch} style={{ marginRight: '12px', color: '#8B1538' }} />
              Find Matches
            </NavLink>
            <NavLink
              to="/dashboard/browse-profiles"
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                color: isActive ? '#8B1538' : '#333',
                textDecoration: 'none',
                backgroundColor: isActive ? '#FFF0F3' : 'transparent',
                borderRight: isActive ? '4px solid #8B1538' : 'none',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              <span style={{ marginRight: '12px' }}>👥</span>
              Browse Profiles
            </NavLink>
            <NavLink
              to="/dashboard/partner-preferences"
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                color: isActive ? '#8B1538' : '#333',
                textDecoration: 'none',
                backgroundColor: isActive ? '#FFF0F3' : 'transparent',
                borderRight: isActive ? '4px solid #8B1538' : 'none',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              <span style={{ marginRight: '12px' }}>❤️</span>
              Preferences
            </NavLink>
            <NavLink
              to="/dashboard/messages"
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                color: isActive ? '#8B1538' : '#333',
                textDecoration: 'none',
                backgroundColor: isActive ? '#FFF0F3' : 'transparent',
                borderRight: isActive ? '4px solid #8B1538' : 'none',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              <span style={{ marginRight: '12px' }}>💬</span>
              Messages
            </NavLink>
            <NavLink
              to="/dashboard/membership"
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                color: isActive ? '#8B1538' : '#333',
                textDecoration: 'none',
                backgroundColor: isActive ? '#FFF0F3' : 'transparent',
                borderRight: isActive ? '4px solid #8B1538' : 'none',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              <span style={{ marginRight: '12px' }}>👑</span>
              Membership
            </NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <main
          style={{
            flex: 1,
            background: 'linear-gradient(135deg, #f5f7fa 0%, #e8e0e5 100%)',
            overflowY: 'auto',
            padding: 0,
          }}
        >
          <Suspense fallback={<LoadingSpinner size="lg" />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </>
  );
};

const App = () => {
  return (
    <StoreProvider>
      <Router>
        <ErrorBoundary>
          <Suspense fallback={<LoadingSpinner size="lg" />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<LandingPage />} />
                <Route path="about" element={<AboutUs />} />
                <Route path="success-stories" element={<SuccessStories />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="forgot-password" element={<ForgotPassword />} />
                <Route path="reset-password/:token" element={<ResetPassword />} />
                <Route path="privacy-policy" element={<PrivacyPolicy />} />
                <Route path="terms-of-service" element={<TermsOfService />} />
              </Route>

              {/* Dashboard Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="my-profile" element={<MyProfile />} />
                <Route path="partner-preferences" element={<PartnerPreferences />} />
                <Route path="find-matches" element={<FindMatches />} />
                <Route path="browse-profiles" element={<ViewProfiles />} />
                <Route path="profile/:id" element={<ViewProfiles />} />
                <Route path="messages" element={<Messages />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="membership" element={<MembershipPlans />} />
                <Route path="payment/:planId" element={<Payment />} />
              </Route>

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requiredRole={['admin', 'super admin']}>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<UsersList />} />
                <Route path="my-users" element={<UsersList isAdminView />} />
                <Route path="admins" element={<AdminsList />} />
                <Route path="profile" element={<AdminProfile />} />
              </Route>

              {/* 404 Page */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </Router>
    </StoreProvider>
  );
};

export default App;
