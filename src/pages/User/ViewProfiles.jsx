import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileAPI } from '../../services/api';
import { extractArray } from '../../utils/apiHelpers';
import {
  FaSearch,
  FaHeart,
  FaMapMarkerAlt,
  FaBriefcase,
  FaGraduationCap,
  FaSpinner,
  FaUser,
  FaEye,
  FaMale,
  FaFemale,
  FaPray,
  FaRing,
} from 'react-icons/fa';
import './ViewProfiles.css';

// Avatar placeholder URLs for profiles without images
const MALE_AVATARS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=male1&backgroundColor=b6e3f4',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=male2&backgroundColor=c0aede',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=male3&backgroundColor=d1d4f9',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=male4&backgroundColor=ffd5dc',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=male5&backgroundColor=ffdfbf',
];

const FEMALE_AVATARS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=female1&backgroundColor=ffd5dc',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=female2&backgroundColor=c0aede',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=female3&backgroundColor=b6e3f4',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=female4&backgroundColor=ffdfbf',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=female5&backgroundColor=d1d4f9',
];

const ViewProfiles = () => {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        setLoading(true);
        const response = await profileAPI.getAllProfiles();
        console.log('Profiles response:', response);
        const profilesData = extractArray(response);
        console.log('Extracted profiles:', profilesData);
        setProfiles(profilesData);
      } catch (err) {
        console.error('Error fetching profiles:', err);
        setError('Failed to load profiles. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, []);

  const calculateAge = (dob) => {
    if (!dob) return 'N/A';
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Get avatar image for profile
  const getAvatarUrl = (profile, index) => {
    // Check for actual profile image from backend
    // First check profileImages array (new field)
    if (profile.profileImages && profile.profileImages.length > 0) {
      return profile.profileImages[0];
    }

    // Then check profileImageUrl (old field)
    if (profile.profileImageUrl) {
      return profile.profileImageUrl;
    }

    // Check other possible field names
    if (profile.profileImage) {
      return profile.profileImage;
    }
    if (profile.images && profile.images.length > 0) {
      return profile.images[0];
    }

    // Use DiceBear avatar based on gender and unique seed as fallback
    const seed = profile._id || index;
    const isMale = profile.gender?.toLowerCase() === 'male';

    if (isMale) {
      return MALE_AVATARS[index % MALE_AVATARS.length] + `&seed=${seed}`;
    } else {
      return FEMALE_AVATARS[index % FEMALE_AVATARS.length] + `&seed=${seed}`;
    }
  };

  const filteredProfiles = profiles.filter((profile) => {
    const matchesSearch =
      `${profile.firstName} ${profile.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.bio?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filter === 'all' || profile.gender?.toLowerCase() === filter;

    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="view-profiles-container">
        <div className="loading-state">
          <FaSpinner className="spinner" />
          <p>Loading profiles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="view-profiles-container">
      {/* Hero Header */}
      <div className="profiles-hero">
        <div className="hero-content">
          <h1>
            <FaHeart className="heart-icon" /> Find Your Perfect Match
          </h1>
          <p>Browse through our verified profiles and find your life partner</p>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">{profiles.length}</span>
            <span className="stat-label">Total Profiles</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {profiles.filter((p) => p.gender === 'Male').length}
            </span>
            <span className="stat-label">Male</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {profiles.filter((p) => p.gender === 'Female').length}
            </span>
            <span className="stat-label">Female</span>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Search and Filter Bar */}
      <div className="search-filter-bar">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name or bio..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            <FaUser /> All
          </button>
          <button
            className={`filter-btn ${filter === 'male' ? 'active' : ''}`}
            onClick={() => setFilter('male')}
          >
            <FaMale /> Male
          </button>
          <button
            className={`filter-btn ${filter === 'female' ? 'active' : ''}`}
            onClick={() => setFilter('female')}
          >
            <FaFemale /> Female
          </button>
        </div>
      </div>

      {/* Profiles Grid */}
      <div className="profiles-grid">
        {filteredProfiles.length === 0 ? (
          <div className="no-profiles">
            <div className="no-profiles-icon">💔</div>
            <h3>No Profiles Found</h3>
            <p>Try adjusting your search or filters</p>
            {profiles.length === 0 && (
              <p className="hint">No profiles have been created yet. Be the first to create one!</p>
            )}
          </div>
        ) : (
          filteredProfiles.map((profile, index) => (
            <div key={profile._id} className="profile-card">
              {/* Profile Image */}
              <div className="profile-image">
                <img
                  src={getAvatarUrl(profile, index)}
                  alt={`${profile.firstName}'s profile`}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${profile.firstName}%20${profile.lastName}&backgroundColor=8B1538`;
                  }}
                />
                <div className="gender-badge" data-gender={profile.gender?.toLowerCase()}>
                  {profile.gender === 'Male' ? <FaMale /> : <FaFemale />}
                </div>
                {profile.isVerified && (
                  <div className="verified-badge" title="Verified Profile">
                    ✓
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <div className="profile-info">
                <h3 className="profile-name">
                  {profile.firstName} {profile.lastName}
                </h3>
                <p className="age-height">
                  {calculateAge(profile.DOB)} yrs • {profile.heightFeet || 'N/A'} ft
                </p>

                <div className="profile-tags">
                  {profile.religionId?.name && (
                    <span className="tag">
                      <FaPray /> {profile.religionId.name}
                    </span>
                  )}
                  {profile.maritalStatusId?.name && (
                    <span className="tag">
                      <FaRing /> {profile.maritalStatusId.name}
                    </span>
                  )}
                </div>

                <div className="profile-details">
                  {(profile.cityId?.name || profile.countryId?.name) && (
                    <span className="detail-item">
                      <FaMapMarkerAlt />
                      {profile.cityId?.name}
                      {profile.cityId?.name && profile.countryId?.name ? ', ' : ''}
                      {profile.countryId?.name}
                    </span>
                  )}
                  {profile.professionId?.name && (
                    <span className="detail-item">
                      <FaBriefcase /> {profile.professionId.name}
                    </span>
                  )}
                  {profile.educationId?.name && (
                    <span className="detail-item">
                      <FaGraduationCap /> {profile.educationId.name}
                    </span>
                  )}
                </div>

                {profile.bio && (
                  <p className="profile-bio">
                    "{profile.bio.length > 80 ? profile.bio.substring(0, 80) + '...' : profile.bio}"
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="profile-actions">
                <button
                  className="btn btn-view"
                  onClick={() => navigate(`/dashboard/profile/${profile._id}`)}
                >
                  <FaEye /> View
                </button>
                <button className="btn btn-interest">
                  <FaHeart /> Interest
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Results Count */}
      {filteredProfiles.length > 0 && (
        <div className="profiles-count">
          Showing {filteredProfiles.length} of {profiles.length} profiles
        </div>
      )}
    </div>
  );
};

export default ViewProfiles;
