import React, { useState, useEffect } from 'react';
import { profileAPI, lookupAPI } from '../services/api';
import { FaMapMarkerAlt, FaHeart, FaRegHeart, FaSearch, FaFilter } from 'react-icons/fa';
import Button from '../components/common/Button';
import './FindMatches.css';

const FindMatches = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    gender: '',
    minAge: '',
    maxAge: '',
    religion: '',
    city: '',
    profession: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  const [religions, setReligions] = useState([]);
  const [cities, setCities] = useState([]);
  const [professions, setProfessions] = useState([]);
  const [likedProfiles, setLikedProfiles] = useState([]);

  useEffect(() => {
    fetchProfiles();
    fetchLookupData();
  }, []);

  const fetchProfiles = async () => {
    try {
      setLoading(true);
      const response = await profileAPI.getAllProfiles();
      setProfiles(response.data.data || []);
    } catch (error) {
      console.error('Error fetching profiles:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLookupData = async () => {
    try {
      const [religionsRes, citiesRes, professionsRes] = await Promise.all([
        lookupAPI.getReligions(),
        lookupAPI.getCities(),
        lookupAPI.getProfessions(),
      ]);
      setReligions(religionsRes.data.data || []);
      setCities(citiesRes.data.data || []);
      setProfessions(professionsRes.data.data || []);
    } catch (error) {
      console.error('Error fetching lookup data:', error);
    }
  };

  const handleLike = (profileId) => {
    setLikedProfiles((prev) =>
      prev.includes(profileId) ? prev.filter((id) => id !== profileId) : [...prev, profileId]
    );
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const filteredProfiles = profiles.filter((profile) => {
    if (filters.gender && profile.gender !== filters.gender) return false;
    if (filters.religion && profile.religionId?._id !== filters.religion) return false;
    if (filters.city && profile.cityId?._id !== filters.city) return false;
    if (filters.profession && profile.professionId?._id !== filters.profession) return false;

    const age = calculateAge(profile.DOB);
    if (filters.minAge && age < parseInt(filters.minAge)) return false;
    if (filters.maxAge && age > parseInt(filters.maxAge)) return false;

    return true;
  });

  return (
    <div className="find-matches-page">
      {/* Hero Section */}
      <section className="matches-hero">
        <div className="container">
          <h1 className="page-title">Find Your Perfect Match</h1>
          <p className="page-subtitle">
            Browse through thousands of verified profiles and find your life partner
          </p>

          {/* Search Bar */}
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by name, profession, location..."
              className="search-input"
            />
            <Button
              variant="primary"
              size="medium"
              onClick={() => setShowFilters(!showFilters)}
              icon={<FaFilter />}
            >
              Filters
            </Button>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      {showFilters && (
        <section className="filters-section">
          <div className="container">
            <div className="filters-grid">
              <div className="filter-group">
                <label>Gender</label>
                <select
                  value={filters.gender}
                  onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                >
                  <option value="">All</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Min Age</label>
                <input
                  type="number"
                  value={filters.minAge}
                  onChange={(e) => setFilters({ ...filters, minAge: e.target.value })}
                  placeholder="18"
                />
              </div>

              <div className="filter-group">
                <label>Max Age</label>
                <input
                  type="number"
                  value={filters.maxAge}
                  onChange={(e) => setFilters({ ...filters, maxAge: e.target.value })}
                  placeholder="60"
                />
              </div>

              <div className="filter-group">
                <label>Religion</label>
                <select
                  value={filters.religion}
                  onChange={(e) => setFilters({ ...filters, religion: e.target.value })}
                >
                  <option value="">All</option>
                  {religions.map((religion) => (
                    <option key={religion._id} value={religion._id}>
                      {religion.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>City</label>
                <select
                  value={filters.city}
                  onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                >
                  <option value="">All</option>
                  {cities.map((city) => (
                    <option key={city._id} value={city._id}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Profession</label>
                <select
                  value={filters.profession}
                  onChange={(e) => setFilters({ ...filters, profession: e.target.value })}
                >
                  <option value="">All</option>
                  {professions.map((profession) => (
                    <option key={profession._id} value={profession._id}>
                      {profession.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="filter-actions">
              <Button
                variant="secondary"
                onClick={() =>
                  setFilters({
                    gender: '',
                    minAge: '',
                    maxAge: '',
                    religion: '',
                    city: '',
                    profession: '',
                  })
                }
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Profiles Grid */}
      <section className="profiles-section">
        <div className="container">
          <div className="section-header">
            <h2>Available Profiles ({filteredProfiles.length})</h2>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading profiles...</p>
            </div>
          ) : filteredProfiles.length === 0 ? (
            <div className="empty-state">
              <p>No profiles found matching your criteria.</p>
              <Button
                variant="primary"
                onClick={() =>
                  setFilters({
                    gender: '',
                    minAge: '',
                    maxAge: '',
                    religion: '',
                    city: '',
                    profession: '',
                  })
                }
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="profiles-grid">
              {filteredProfiles.map((profile) => (
                <div key={profile._id} className="profile-card">
                  <div className="profile-image-wrapper">
                    <img
                      src={profile.images?.[0] || '/images/default-avatar.jpg'}
                      alt={`${profile.firstName} ${profile.lastName}`}
                      className="profile-image"
                    />
                    <button
                      className={`like-button ${likedProfiles.includes(profile._id) ? 'liked' : ''}`}
                      onClick={() => handleLike(profile._id)}
                    >
                      {likedProfiles.includes(profile._id) ? <FaHeart /> : <FaRegHeart />}
                    </button>
                  </div>

                  <div className="profile-info">
                    <h3 className="profile-name">
                      {profile.firstName} {profile.lastName}
                    </h3>
                    <p className="profile-age-location">
                      {calculateAge(profile.DOB)} years • <FaMapMarkerAlt />{' '}
                      {profile.cityId?.name || 'N/A'}
                    </p>
                    <p className="profile-profession">
                      {profile.professionId?.name || 'Not specified'}
                    </p>
                    <p className="profile-bio">
                      {profile.bio?.substring(0, 100)}
                      {profile.bio?.length > 100 ? '...' : ''}
                    </p>

                    <div className="profile-details">
                      <span className="detail-badge">{profile.religionId?.name}</span>
                      <span className="detail-badge">{profile.heightFeet}</span>
                      <span className="detail-badge">{profile.maritalStatusId?.name}</span>
                    </div>

                    <Button variant="primary" size="medium" fullWidth>
                      View Profile
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default FindMatches;
