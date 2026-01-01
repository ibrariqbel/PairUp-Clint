import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/Store';
import { profileAPI } from '../../services/api';
import {
  FaUserEdit,
  FaHeart,
  FaEnvelope,
  FaChartLine,
  FaSearch,
  FaCrown,
  FaBell,
  FaCheckCircle,
  FaTrophy,
  FaFire,
} from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    views: 0,
    matches: 0,
    messages: 0,
    interests: 0,
  });
  const [profileCompletion, setProfileCompletion] = useState(0);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        if (user?.profileId) {
          const response = await profileAPI.getProfileById(user.profileId);
          setProfile(response.data.data);
          calculateProfileCompletion(response.data.data);
        }

        // Mock stats - replace with real API call when available
        setStats({
          views: Math.floor(Math.random() * 50) + 10,
          matches: Math.floor(Math.random() * 20) + 5,
          messages: Math.floor(Math.random() * 15) + 2,
          interests: Math.floor(Math.random() * 30) + 8,
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user]);

  const calculateProfileCompletion = (profileData) => {
    if (!profileData) {
      setProfileCompletion(0);
      return;
    }

    const fields = [
      profileData.firstName,
      profileData.lastName,
      profileData.DOB,
      profileData.gender,
      profileData.heightFeet,
      profileData.bio,
      profileData.maritalStatusId,
      profileData.religionId,
      profileData.educationId,
      profileData.professionId,
      profileData.countryId,
      profileData.cityId,
      profileData.profileImageUrl,
    ];

    const filledFields = fields.filter((field) => field && field !== '').length;
    const percentage = Math.round((filledFields / fields.length) * 100);
    setProfileCompletion(percentage);
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="user-dashboard">
      {/* Welcome Header */}
      <div className="dashboard-welcome">
        <div className="welcome-content">
          <h1>Welcome back, {user?.username || 'User'}! 👋</h1>
          <p>Find your perfect match today!</p>
        </div>
        <div className="welcome-actions">
          <button className="btn-icon">
            <FaBell />
            <span className="badge">3</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card stat-primary">
          <div className="stat-icon">
            <FaChartLine />
          </div>
          <div className="stat-info">
            <h3>{stats.views}</h3>
            <p>Profile Views</p>
            <span className="stat-trend">+12% this week</span>
          </div>
        </div>

        <div className="stat-card stat-success">
          <div className="stat-icon">
            <FaHeart />
          </div>
          <div className="stat-info">
            <h3>{stats.matches}</h3>
            <p>New Matches</p>
            <span className="stat-trend">+5 today</span>
          </div>
        </div>

        <div className="stat-card stat-info">
          <div className="stat-icon">
            <FaEnvelope />
          </div>
          <div className="stat-info">
            <h3>{stats.messages}</h3>
            <p>Messages</p>
            <span className="stat-trend">2 unread</span>
          </div>
        </div>

        <div className="stat-card stat-warning">
          <div className="stat-icon">
            <FaFire />
          </div>
          <div className="stat-info">
            <h3>{stats.interests}</h3>
            <p>Interests Sent</p>
            <span className="stat-trend">Pending response</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-content-grid">
        {/* Profile Status Card */}
        <div className="profile-status-card">
          <div className="card-header">
            <h3>Profile Status</h3>
            {profile ? (
              <span className="status-badge status-active">Active</span>
            ) : (
              <span className="status-badge status-incomplete">Incomplete</span>
            )}
          </div>

          {profile ? (
            <div className="profile-info">
              <div className="profile-avatar-large">
                <img
                  src={
                    profile.profileImages?.length > 0
                      ? profile.profileImages[0]
                      : profile.profileImageUrl
                        ? profile.profileImageUrl
                        : `https://ui-avatars.com/api/?name=${profile.firstName}+${profile.lastName}&background=667eea&color=fff&size=200`
                  }
                  alt="Profile"
                />
                {profileCompletion === 100 && (
                  <div className="verified-badge">
                    <FaCheckCircle />
                  </div>
                )}
              </div>

              <div className="profile-details">
                <h2>
                  {profile.firstName} {profile.lastName}
                </h2>
                <p className="profile-meta">
                  {profile.age || 'N/A'} years •{' '}
                  {profile.cityId?.name || profile.cityId || 'Location not set'}
                </p>
                <p className="profile-bio">{profile.bio?.substring(0, 100)}...</p>
              </div>

              {/* Profile Completion */}
              <div className="profile-completion">
                <div className="completion-header">
                  <span>Profile Completion</span>
                  <span className="completion-percentage">{profileCompletion}%</span>
                </div>
                <div className="progress-bar-wrapper">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${profileCompletion}%` }}
                  ></div>
                </div>
                {profileCompletion < 100 && (
                  <p className="completion-hint">Complete your profile to get more matches!</p>
                )}
              </div>

              <Link to="/dashboard/my-profile" className="btn btn-primary-outline">
                <FaUserEdit /> Edit Profile
              </Link>
            </div>
          ) : (
            <div className="profile-empty">
              <div className="empty-icon">
                <FaUserEdit />
              </div>
              <h3>Complete Your Profile</h3>
              <p>Create your profile to start finding matches</p>
              <Link to="/dashboard/my-profile" className="btn btn-primary-gradient">
                Create Profile Now
              </Link>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-card">
          <div className="card-header">
            <h3>Quick Actions</h3>
          </div>
          <div className="action-buttons-grid">
            <Link to="/dashboard/find-matches" className="action-button">
              <div className="action-icon">
                <FaSearch />
              </div>
              <div className="action-content">
                <h4>Browse Profiles</h4>
                <p>Find your match</p>
              </div>
            </Link>

            <Link to="/dashboard/partner-preferences" className="action-button">
              <div className="action-icon">
                <FaHeart />
              </div>
              <div className="action-content">
                <h4>Preferences</h4>
                <p>Set your criteria</p>
              </div>
            </Link>

            <Link to="/dashboard/membership" className="action-button">
              <div className="action-icon">
                <FaCrown />
              </div>
              <div className="action-content">
                <h4>Upgrade</h4>
                <p>Premium features</p>
              </div>
            </Link>

            <Link to="/dashboard/messages" className="action-button">
              <div className="action-icon">
                <FaEnvelope />
              </div>
              <div className="action-content">
                <h4>Messages</h4>
                <p>Chat with matches</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity-card">
          <div className="card-header">
            <h3>Recent Activity</h3>
            <Link to="/dashboard/notifications" className="view-all-link">
              View All
            </Link>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon activity-icon-success">
                <FaHeart />
              </div>
              <div className="activity-content">
                <h4>New Match!</h4>
                <p>You have a new match with Sarah</p>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon activity-icon-info">
                <FaEnvelope />
              </div>
              <div className="activity-content">
                <h4>Message Received</h4>
                <p>You received a message from Ahmed</p>
                <span className="activity-time">5 hours ago</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon activity-icon-warning">
                <FaChartLine />
              </div>
              <div className="activity-content">
                <h4>Profile Viewed</h4>
                <p>Your profile was viewed 12 times this week</p>
                <span className="activity-time">1 day ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Card */}
        <div className="achievement-card">
          <div className="card-header">
            <h3>Achievements</h3>
          </div>
          <div className="achievements-grid">
            <div className="achievement-badge earned">
              <FaTrophy />
              <span>Profile Complete</span>
            </div>
            <div className="achievement-badge">
              <FaHeart />
              <span>First Match</span>
            </div>
            <div className="achievement-badge">
              <FaCrown />
              <span>Premium Member</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
