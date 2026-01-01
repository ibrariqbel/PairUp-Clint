import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/Store';
import { lookupAPI, profileAPI } from '../../services/api';
import { extractArray } from '../../utils/apiHelpers';
import { FaCamera, FaSave, FaArrowLeft, FaSpinner, FaTrash } from 'react-icons/fa';
import './MyProfile.css';

const MyProfile = () => {
  const navigate = useNavigate();
  const {
    auth: { user },
    profile: { create, update, current, all, switch: switchProfile, delete: deleteProfile },
  } = useStore();
  const [currentProfile, setCurrentProfile] = useState(current);
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Lookup data from API
  const [lookupData, setLookupData] = useState({
    maritalStatuses: [],
    religions: [],
    countries: [],
    cities: [],
    educationLevels: [],
    professions: [],
    communities: [],
    motherTongues: [],
  });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    DOB: '',
    gender: '',
    heightFeet: '',
    bio: '',
    maritalStatusId: '',
    religionId: '',
    communityId: '',
    motherTongeId: '',
    countryId: '',
    cityId: '',
    educationId: '',
    professionId: '',
  });

  const [previewImages, setPreviewImages] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);

  // Fetch lookup data on mount
  useEffect(() => {
    const fetchLookupData = async () => {
      try {
        setFetchingData(true);

        // Fetch all lookup data in parallel
        const results = await Promise.allSettled([
          lookupAPI.getMaritalStatuses(),
          lookupAPI.getReligions(),
          lookupAPI.getCountries(),
          lookupAPI.getEducationLevels(),
          lookupAPI.getProfessions(),
          lookupAPI.getCommunities(),
          lookupAPI.getMotherTongues(),
        ]);

        console.log('Lookup API results:', results); // Debug log

        setLookupData({
          maritalStatuses: results[0].status === 'fulfilled' ? extractArray(results[0].value) : [],
          religions: results[1].status === 'fulfilled' ? extractArray(results[1].value) : [],
          countries: results[2].status === 'fulfilled' ? extractArray(results[2].value) : [],
          cities: [],
          educationLevels: results[3].status === 'fulfilled' ? extractArray(results[3].value) : [],
          professions: results[4].status === 'fulfilled' ? extractArray(results[4].value) : [],
          communities: results[5].status === 'fulfilled' ? extractArray(results[5].value) : [],
          motherTongues: results[6].status === 'fulfilled' ? extractArray(results[6].value) : [],
        });

        // If current profile exists, load existing data
        if (currentProfile) {
          const existingProfile = currentProfile;
          if (existingProfile) {
            setFormData({
              firstName: existingProfile.firstName || '',
              lastName: existingProfile.lastName || '',
              DOB: existingProfile.DOB ? existingProfile.DOB.split('T')[0] : '',
              gender: existingProfile.gender || '',
              heightFeet: existingProfile.heightFeet || '',
              bio: existingProfile.bio || '',
              maritalStatusId:
                existingProfile.maritalStatusId?._id || existingProfile.maritalStatusId || '',
              religionId: existingProfile.religionId?._id || existingProfile.religionId || '',
              communityId: existingProfile.communityId?._id || existingProfile.communityId || '',
              motherTongeId:
                existingProfile.motherTongeId?._id || existingProfile.motherTongeId || '',
              countryId: existingProfile.countryId?._id || existingProfile.countryId || '',
              cityId: existingProfile.cityId?._id || existingProfile.cityId || '',
              educationId: existingProfile.educationId?._id || existingProfile.educationId || '',
              professionId: existingProfile.professionId?._id || existingProfile.professionId || '',
            });

            // Load existing profile images
            if (existingProfile.profileImages && existingProfile.profileImages.length > 0) {
              setPreviewImages(existingProfile.profileImages);
            } else if (existingProfile.profileImageUrl) {
              setPreviewImages([existingProfile.profileImageUrl]);
            }

            // Fetch cities for selected country
            if (existingProfile.countryId) {
              const countryId = existingProfile.countryId?._id || existingProfile.countryId;
              try {
                const citiesRes = await lookupAPI.getCities(countryId);
                setLookupData((prev) => ({
                  ...prev,
                  cities: extractArray(citiesRes),
                }));
              } catch (e) {
                console.error('Error fetching cities:', e);
              }
            }
          }
        }
      } catch (err) {
        console.error('Error fetching lookup data:', err);
        setError('Failed to load form data. Please refresh the page.');
      } finally {
        setFetchingData(false);
      }
    };

    fetchLookupData();
  }, [user]);

  // Fetch cities when country changes
  useEffect(() => {
    const fetchCities = async () => {
      if (formData.countryId) {
        try {
          const citiesRes = await lookupAPI.getCities(formData.countryId);
          setLookupData((prev) => ({
            ...prev,
            cities: extractArray(citiesRes),
          }));
        } catch (err) {
          console.error('Error fetching cities:', err);
        }
      } else {
        setLookupData((prev) => ({ ...prev, cities: [] }));
        setFormData((prev) => ({ ...prev, cityId: '' }));
      }
    };

    fetchCities();
  }, [formData.countryId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'countryId' ? { cityId: '' } : {}),
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const newPreviewImages = [];
    const newImageFiles = [];

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        newPreviewImages.push(reader.result);
        newImageFiles.push(file);

        // Update state when all files are processed
        if (newPreviewImages.length === files.length) {
          setPreviewImages((prev) => [...prev, ...newPreviewImages]);
          setImageFiles((prev) => [...prev, ...newImageFiles]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index) => {
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDeleteProfile = async (profileId) => {
    if (
      window.confirm('Are you sure you want to delete this profile? This action cannot be undone.')
    ) {
      try {
        const result = await deleteProfile(profileId);
        if (result.success) {
          setSuccess('Profile deleted successfully!');
          setTimeout(() => {
            if (all.length <= 1) {
              navigate('/dashboard');
            }
          }, 1500);
        } else {
          setError(result.message || 'Failed to delete profile');
        }
      } catch (err) {
        setError('Failed to delete profile. Please try again.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validate required fields
      if (
        !formData.firstName ||
        !formData.lastName ||
        !formData.DOB ||
        !formData.gender ||
        !formData.heightFeet ||
        !formData.bio
      ) {
        setError(
          'Please fill all required fields (First Name, Last Name, DOB, Gender, Height, Bio)'
        );
        setLoading(false);
        return;
      }

      // Build profile data - only include fields that have values
      const profileData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        DOB: formData.DOB,
        gender: formData.gender,
        heightFeet: parseFloat(formData.heightFeet),
        bio: formData.bio,
      };

      // Only add optional ObjectId fields if they have values
      if (formData.maritalStatusId) profileData.maritalStatusId = formData.maritalStatusId;
      if (formData.religionId) profileData.religionId = formData.religionId;
      if (formData.communityId) profileData.communityId = formData.communityId;
      if (formData.motherTongeId) profileData.motherTongeId = formData.motherTongeId;
      if (formData.countryId) profileData.countryId = formData.countryId;
      if (formData.cityId) profileData.cityId = formData.cityId;
      if (formData.educationId) profileData.educationId = formData.educationId;
      if (formData.professionId) profileData.professionId = formData.professionId;

      let result;
      if (currentProfile) {
        result = await update(currentProfile._id, profileData);
      } else {
        result = await create(profileData);
      }

      if (result.data) {
        // Upload images if any were selected
        if (imageFiles.length > 0) {
          try {
            const profileId = result.data._id || result.data.id;
            const formData = new FormData();

            imageFiles.forEach((file) => {
              formData.append('images', file);
            });

            const uploadRes = await profileAPI.uploadProfileImages(profileId, formData);
            console.log('Images uploaded successfully');

            // Backend (uploadProfilesImage) returns { uploadedImages, totalImages } in payload
            const uploaded =
              uploadRes?.data?.payload?.uploadedImages ||
              uploadRes?.data?.data?.uploadedImages ||
              [];
            if (uploaded.length > 0) {
              setPreviewImages((prev) => [...prev, ...uploaded]);
              setImageFiles([]);
            }
          } catch (uploadError) {
            console.error('Image upload error:', uploadError);
            // Don't fail the whole process if image upload fails
            setError('Profile saved but images failed to upload. You can add them later.');
          }
        }

        setSuccess('Profile saved successfully!');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      }
    } catch (err) {
      console.error('Profile save error:', err);
      setError(err.response?.data?.message || 'Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (dob) => {
    if (!dob) return '';
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  if (fetchingData) {
    return (
      <div className="my-profile-container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <FaSpinner
            style={{ fontSize: '3rem', color: '#8B1538', animation: 'spin 1s linear infinite' }}
          />
          <p>Loading form data...</p>
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  return (
    <div className="my-profile-container">
      <div className="container">
        <div className="profile-header">
          <button
            className="btn btn-outline-secondary me-3"
            onClick={() => navigate('/dashboard')}
            type="button"
          >
            <FaArrowLeft /> Back to Dashboard
          </button>
          <h1>{currentProfile ? 'Edit Profile' : 'Create New Profile'}</h1>
          <p className="text-muted">Complete your profile to find your perfect match</p>

          {/* Profile Selector */}
          {all && all.length > 0 && (
            <div
              className="profile-selector"
              style={{
                marginBottom: '2rem',
                padding: '1rem',
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
              }}
            >
              <h5 style={{ marginBottom: '1rem', color: '#8B1538' }}>
                Your Profiles ({all.length})
              </h5>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                {all.map((profile, index) => (
                  <div
                    key={profile._id}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        switchProfile(profile._id).then(() => setCurrentProfile(profile))
                      }
                      style={{
                        padding: '0.5rem 1rem',
                        border:
                          currentProfile?._id === profile._id
                            ? '2px solid #8B1538'
                            : '1px solid #ddd',
                        backgroundColor: currentProfile?._id === profile._id ? '#FFF0F3' : 'white',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                      }}
                    >
                      {profile.firstName} {profile.lastName}{' '}
                      {currentProfile?._id === profile._id && '(Current)'}
                    </button>
                    {all.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteProfile(profile._id)}
                        style={{
                          padding: '0.5rem',
                          border: '1px solid #dc3545',
                          backgroundColor: '#dc3545',
                          color: 'white',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.8rem',
                        }}
                        title="Delete profile"
                      >
                        <FaTrash />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setCurrentProfile(null);
                    setFormData({
                      firstName: '',
                      lastName: '',
                      DOB: '',
                      gender: '',
                      heightFeet: '',
                      bio: '',
                      maritalStatusId: '',
                      religionId: '',
                      communityId: '',
                      motherTongeId: '',
                      countryId: '',
                      cityId: '',
                      educationId: '',
                      professionId: '',
                    });
                    setPreviewImages([]);
                    setImageFiles([]);
                  }}
                  style={{
                    padding: '0.5rem 1rem',
                    border: '2px dashed #8B1538',
                    backgroundColor: 'white',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    color: '#8B1538',
                  }}
                >
                  + Create New Profile
                </button>
              </div>
            </div>
          )}
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="profile-form">
          {/* Profile Photos */}
          <div className="form-section">
            <h3>Profile Photos</h3>
            <div className="photo-upload-section">
              <div className="photo-preview-grid">
                {previewImages.map((img, index) => (
                  <div key={index} className="photo-preview">
                    <img src={img} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-photo-btn"
                      onClick={() => handleRemoveImage(index)}
                      title="Remove photo"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {[...Array(Math.max(0, 4 - previewImages.length))].map((_, index) => (
                  <div key={`empty-${index}`} className="photo-upload-box">
                    <input
                      type="file"
                      id={`photo-${index}`}
                      accept="image/*"
                      onChange={handleImageChange}
                      style={{ display: 'none' }}
                    />
                    <label htmlFor={`photo-${index}`} className="photo-upload-label">
                      <FaCamera />
                      <span>Add Photo</span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="form-section">
            <h3>Basic Information</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter your first name"
                    required
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter your last name"
                    required
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Date of Birth *</label>
                  <input
                    type="date"
                    name="DOB"
                    value={formData.DOB}
                    onChange={handleChange}
                    required
                  />
                  {formData.DOB && (
                    <small className="text-muted">Age: {calculateAge(formData.DOB)} years</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Gender *</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} required>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Height (feet) *</label>
                  <input
                    type="number"
                    step="0.1"
                    name="heightFeet"
                    value={formData.heightFeet}
                    onChange={handleChange}
                    placeholder="e.g., 5.6"
                    required
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Marital Status</label>
                  <select
                    name="maritalStatusId"
                    value={formData.maritalStatusId}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    {lookupData.maritalStatuses.map((status) => (
                      <option key={status._id} value={status._id}>
                        {status.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Religion</label>
                  <select name="religionId" value={formData.religionId} onChange={handleChange}>
                    <option value="">Select Religion</option>
                    {lookupData.religions.map((religion) => (
                      <option key={religion._id} value={religion._id}>
                        {religion.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Community</label>
                  <select name="communityId" value={formData.communityId} onChange={handleChange}>
                    <option value="">Select Community</option>
                    {lookupData.communities.map((community) => (
                      <option key={community._id} value={community._id}>
                        {community.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Mother Tongue</label>
                  <select
                    name="motherTongeId"
                    value={formData.motherTongeId}
                    onChange={handleChange}
                  >
                    <option value="">Select Mother Tongue</option>
                    {lookupData.motherTongues.map((tongue) => (
                      <option key={tongue._id} value={tongue._id}>
                        {tongue.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="form-section">
            <h3>Location</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Country</label>
                  <select name="countryId" value={formData.countryId} onChange={handleChange}>
                    <option value="">Select Country</option>
                    {lookupData.countries.map((country) => (
                      <option key={country._id} value={country._id}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>City</label>
                  <select
                    name="cityId"
                    value={formData.cityId}
                    onChange={handleChange}
                    disabled={!formData.countryId}
                  >
                    <option value="">
                      {formData.countryId ? 'Select City' : 'Select Country First'}
                    </option>
                    {lookupData.cities.map((city) => (
                      <option key={city._id} value={city._id}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Education & Career */}
          <div className="form-section">
            <h3>Education & Career</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Education Level</label>
                  <select name="educationId" value={formData.educationId} onChange={handleChange}>
                    <option value="">Select Education</option>
                    {lookupData.educationLevels.map((edu) => (
                      <option key={edu._id} value={edu._id}>
                        {edu.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Profession</label>
                  <select name="professionId" value={formData.professionId} onChange={handleChange}>
                    <option value="">Select Profession</option>
                    {lookupData.professions.map((prof) => (
                      <option key={prof._id} value={prof._id}>
                        {prof.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* About Me */}
          <div className="form-section">
            <h3>About Me</h3>
            <div className="form-group">
              <label>Bio / About Yourself *</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself, your interests, hobbies, and what you're looking for in a partner..."
                rows={5}
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <FaSpinner className="spinner" style={{ animation: 'spin 1s linear infinite' }} />{' '}
                  Saving...
                </>
              ) : (
                <>
                  <FaSave /> Save Profile
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MyProfile;
