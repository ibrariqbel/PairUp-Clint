import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/Store';
import { profileAPI, lookupAPI } from '../../services/api';
import Button from '../common/Button';
import { FaUser, FaMapMarkerAlt, FaPrayingHands, FaGraduationCap, FaCamera } from 'react-icons/fa';
import './ProfileForm.css';

const ProfileForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Lookup Data
  const [lookups, setLookups] = useState({
    maritalStatuses: [],
    religions: [],
    communities: [],
    motherTongues: [],
    countries: [],
    cities: [],
    educationLevels: [],
    professions: [],
  });

  // Form Data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    dateOfBirth: '',
    maritalStatusId: '',
    heightFeet: '',
    heightInches: '',
    religionId: '',
    communityId: '',
    motherTongueId: '',
    countryId: '',
    cityId: '',
    educationLevelId: '',
    professionId: '',
    annualIncome: '',
    bio: '',
    diet: '',
    smoking: '',
    drinking: '',
  });

  useEffect(() => {
    fetchLookupData();
    if (user?.profileId) {
      fetchProfileData(user.profileId);
    }
  }, [user]);

  const fetchLookupData = async () => {
    try {
      const [
        maritalRes,
        religionRes,
        communityRes,
        tongueRes,
        countryRes,
        cityRes,
        eduRes,
        profRes,
      ] = await Promise.all([
        lookupAPI.getMaritalStatuses(),
        lookupAPI.getReligions(),
        lookupAPI.getCommunities(),
        lookupAPI.getMotherTongues(),
        lookupAPI.getCountries(),
        lookupAPI.getCities(),
        lookupAPI.getEducationLevels(),
        lookupAPI.getProfessions(),
      ]);

      setLookups({
        maritalStatuses: maritalRes.data.data || [],
        religions: religionRes.data.data || [],
        communities: communityRes.data.data || [],
        motherTongues: tongueRes.data.data || [],
        countries: countryRes.data.data || [],
        cities: cityRes.data.data || [],
        educationLevels: eduRes.data.data || [],
        professions: profRes.data.data || [],
      });
    } catch (err) {
      console.error('Error fetching lookup data:', err);
    }
  };

  const fetchProfileData = async (profileId) => {
    try {
      const response = await profileAPI.getProfileById(profileId);
      const profile = response.data.data;
      if (profile) {
        // Map profile data to form state
        // Note: This mapping depends on exact API response structure
        setFormData({
          firstName: profile.firstName || '',
          lastName: profile.lastName || '',
          gender: profile.gender || '',
          dateOfBirth: profile.DOB ? profile.DOB.split('T')[0] : '',
          maritalStatusId: profile.maritalStatusId?._id || '',
          heightFeet: profile.heightFeet || '',
          heightInches: profile.heightInches || '',
          religionId: profile.religionId?._id || '',
          communityId: profile.communityId?._id || '',
          motherTongueId: profile.motherTongeId?._id || profile.motherTongeId || '',
          countryId: profile.countryId?._id || '',
          cityId: profile.cityId?._id || '',
          educationLevelId: profile.educationId?._id || profile.educationId || '',
          professionId: profile.professionId?._id || '',
          annualIncome: profile.annualIncome || '',
          bio: profile.bio || '',
          diet: profile.diet || '',
          smoking: profile.smoking || '',
          drinking: profile.drinking || '',
        });
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Combine height
      const profileData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        DOB: formData.dateOfBirth,
        gender: formData.gender,
        bio: formData.bio,
        heightFeet: formData.heightFeet,
        maritalStatusId: formData.maritalStatusId,
        religionId: formData.religionId,
        communityId: formData.communityId,
        motherTongeId: formData.motherTongueId,
        countryId: formData.countryId,
        cityId: formData.cityId,
        educationId: formData.educationLevelId,
        professionId: formData.professionId,
        // Additional optional fields (ignored by backend if not defined)
        annualIncome: formData.annualIncome,
        diet: formData.diet,
        smoking: formData.smoking,
        drinking: formData.drinking,
      };

      if (user.profileId) {
        await profileAPI.updateProfile(user.profileId, profileData);
      } else {
        await profileAPI.createProfile(profileData);
      }

      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving profile');
      console.error('Save profile error:', err);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const renderStep1 = () => (
    <div className="form-step">
      <h3 className="mb-4">
        <FaUser className="me-2" /> Basic Information
      </h3>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">First Name</label>
          <input
            type="text"
            className="form-control"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Last Name</label>
          <input
            type="text"
            className="form-control"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Gender</label>
          <select
            className="form-select"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Date of Birth</label>
          <input
            type="date"
            className="form-control"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Marital Status</label>
          <select
            className="form-select"
            name="maritalStatusId"
            value={formData.maritalStatusId}
            onChange={handleChange}
            required
          >
            <option value="">Select Status</option>
            {lookups.maritalStatuses.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Height</label>
          <div className="d-flex gap-2">
            <select
              className="form-select"
              name="heightFeet"
              value={formData.heightFeet}
              onChange={handleChange}
              required
            >
              <option value="">Feet</option>
              {[4, 5, 6, 7].map((ft) => (
                <option key={ft} value={ft}>
                  {ft} ft
                </option>
              ))}
            </select>
            <select
              className="form-select"
              name="heightInches"
              value={formData.heightInches}
              onChange={handleChange}
              required
            >
              <option value="">Inches</option>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((inc) => (
                <option key={inc} value={inc}>
                  {inc} in
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="text-end mt-4">
        <Button variant="primary" onClick={nextStep}>
          Next: Location
        </Button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="form-step">
      <h3 className="mb-4">
        <FaMapMarkerAlt className="me-2" /> Location Details
      </h3>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Country</label>
          <select
            className="form-select"
            name="countryId"
            value={formData.countryId}
            onChange={handleChange}
            required
          >
            <option value="">Select Country</option>
            {lookups.countries.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">City</label>
          <select
            className="form-select"
            name="cityId"
            value={formData.cityId}
            onChange={handleChange}
            required
          >
            <option value="">Select City</option>
            {lookups.cities.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="d-flex justify-content-between mt-4">
        <Button variant="secondary" onClick={prevStep}>
          Back
        </Button>
        <Button variant="primary" onClick={nextStep}>
          Next: Religion
        </Button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="form-step">
      <h3 className="mb-4">
        <FaPrayingHands className="me-2" /> Religion & Community
      </h3>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Religion</label>
          <select
            className="form-select"
            name="religionId"
            value={formData.religionId}
            onChange={handleChange}
            required
          >
            <option value="">Select Religion</option>
            {lookups.religions.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Community</label>
          <select
            className="form-select"
            name="communityId"
            value={formData.communityId}
            onChange={handleChange}
            required
          >
            <option value="">Select Community</option>
            {lookups.communities.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Mother Tongue</label>
          <select
            className="form-select"
            name="motherTongueId"
            value={formData.motherTongueId}
            onChange={handleChange}
            required
          >
            <option value="">Select Mother Tongue</option>
            {lookups.motherTongues.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="d-flex justify-content-between mt-4">
        <Button variant="secondary" onClick={prevStep}>
          Back
        </Button>
        <Button variant="primary" onClick={nextStep}>
          Next: Education
        </Button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="form-step">
      <h3 className="mb-4">
        <FaGraduationCap className="me-2" /> Education & Career
      </h3>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Education Level</label>
          <select
            className="form-select"
            name="educationLevelId"
            value={formData.educationLevelId}
            onChange={handleChange}
            required
          >
            <option value="">Select Education</option>
            {lookups.educationLevels.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Profession</label>
          <select
            className="form-select"
            name="professionId"
            value={formData.professionId}
            onChange={handleChange}
            required
          >
            <option value="">Select Profession</option>
            {lookups.professions.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Annual Income</label>
          <input
            type="text"
            className="form-control"
            name="annualIncome"
            value={formData.annualIncome}
            onChange={handleChange}
            placeholder="e.g. 10 Lakhs"
          />
        </div>
      </div>
      <div className="d-flex justify-content-between mt-4">
        <Button variant="secondary" onClick={prevStep}>
          Back
        </Button>
        <Button variant="primary" onClick={nextStep}>
          Next: About
        </Button>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="form-step">
      <h3 className="mb-4">
        <FaUser className="me-2" /> About Me
      </h3>
      <div className="row">
        <div className="col-12 mb-3">
          <label className="form-label">Bio</label>
          <textarea
            className="form-control"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="4"
            placeholder="Tell us about yourself..."
          ></textarea>
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Diet</label>
          <select className="form-select" name="diet" value={formData.diet} onChange={handleChange}>
            <option value="">Select Diet</option>
            <option value="Veg">Vegetarian</option>
            <option value="Non-Veg">Non-Vegetarian</option>
            <option value="Eggetarian">Eggetarian</option>
          </select>
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Smoking</label>
          <select
            className="form-select"
            name="smoking"
            value={formData.smoking}
            onChange={handleChange}
          >
            <option value="">Select Option</option>
            <option value="No">No</option>
            <option value="Yes">Yes</option>
            <option value="Occasionally">Occasionally</option>
          </select>
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Drinking</label>
          <select
            className="form-select"
            name="drinking"
            value={formData.drinking}
            onChange={handleChange}
          >
            <option value="">Select Option</option>
            <option value="No">No</option>
            <option value="Yes">Yes</option>
            <option value="Occasionally">Occasionally</option>
          </select>
        </div>
      </div>
      <div className="d-flex justify-content-between mt-4">
        <Button variant="secondary" onClick={prevStep}>
          Back
        </Button>
        <Button variant="primary" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Saving...' : 'Save Profile'}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="profile-form-container container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-5">
              <h2 className="text-center mb-5">
                {user?.profileId ? 'Edit Profile' : 'Create Your Profile'}
              </h2>

              {/* Progress Bar */}
              <div className="progress mb-5" style={{ height: '5px' }}>
                <div
                  className="progress-bar bg-maroon"
                  role="progressbar"
                  style={{ width: `${(step / 5) * 100}%` }}
                ></div>
              </div>

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={(e) => e.preventDefault()}>
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3()}
                {step === 4 && renderStep4()}
                {step === 5 && renderStep5()}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileForm;
