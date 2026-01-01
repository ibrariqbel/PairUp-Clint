import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/Store';
import { lookupAPI, partnerPreferenceAPI } from '../../services/api';
import { extractArray } from '../../utils/apiHelpers';
import { FaSave, FaArrowLeft, FaSpinner, FaHeart } from 'react-icons/fa';
import './PartnerPreferences.css';

const PartnerPreferences = () => {
  const navigate = useNavigate();
  const {
    auth: { user },
  } = useStore();
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Lookup data
  const [lookupData, setLookupData] = useState({
    maritalStatuses: [],
    religions: [],
    countries: [],
    educationLevels: [],
    professions: [],
  });

  const [formData, setFormData] = useState({
    minAge: 18,
    maxAge: 35,
    minHeightFeet: 4.5,
    maxHeightFeet: 6.5,
    maritalStatusId: '',
    religionId: '',
    countryId: '',
    educationId: '',
    professionId: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setFetchingData(true);

        const results = await Promise.allSettled([
          lookupAPI.getMaritalStatuses(),
          lookupAPI.getReligions(),
          lookupAPI.getCountries(),
          lookupAPI.getEducationLevels(),
          lookupAPI.getProfessions(),
        ]);

        setLookupData({
          maritalStatuses: extractArray(
            results[0].status === 'fulfilled' ? results[0].value : null
          ),
          religions: extractArray(results[1].status === 'fulfilled' ? results[1].value : null),
          countries: extractArray(results[2].status === 'fulfilled' ? results[2].value : null),
          educationLevels: extractArray(
            results[3].status === 'fulfilled' ? results[3].value : null
          ),
          professions: extractArray(results[4].status === 'fulfilled' ? results[4].value : null),
        });

        // Try to load existing preferences
        if (user?.profileId) {
          try {
            const prefRes = await partnerPreferenceAPI.getPreference(user.profileId);
            if (prefRes.data?.data) {
              const pref = prefRes.data.data;
              setFormData({
                minAge: pref.minAge || 18,
                maxAge: pref.maxAge || 35,
                minHeightFeet: pref.minHeightFeet || 4.5,
                maxHeightFeet: pref.maxHeightFeet || 6.5,
                maritalStatusId: pref.maritalStatusId?._id || pref.maritalStatusId || '',
                religionId: pref.religionId?._id || pref.religionId || '',
                countryId: pref.countryId?._id || pref.countryId || '',
                educationId: pref.educationId?._id || pref.educationId || '',
                professionId: pref.professionId?._id || pref.professionId || '',
              });
            }
          } catch (e) {
            // No existing preferences - that's okay
            console.log('No existing preferences found');
          }
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data');
      } finally {
        setFetchingData(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const prefData = {
        minAge: parseInt(formData.minAge),
        maxAge: parseInt(formData.maxAge),
        minHeightFeet: parseFloat(formData.minHeightFeet),
        maxHeightFeet: parseFloat(formData.maxHeightFeet),
      };

      if (formData.maritalStatusId) prefData.maritalStatusId = formData.maritalStatusId;
      if (formData.religionId) prefData.religionId = formData.religionId;
      if (formData.countryId) prefData.countryId = formData.countryId;
      if (formData.educationId) prefData.educationId = formData.educationId;
      if (formData.professionId) prefData.professionId = formData.professionId;

      if (!user?.profileId) {
        setError('Please create a profile first before setting preferences');
        setLoading(false);
        return;
      }

      await partnerPreferenceAPI.savePreference(user.profileId, prefData);
      setSuccess('Partner preferences saved successfully!');

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      console.error('Error saving preferences:', err);
      setError(err.response?.data?.message || 'Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  if (fetchingData) {
    return (
      <div className="partner-preferences-container">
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
          <p>Loading preferences...</p>
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  return (
    <div className="partner-preferences-container">
      <div className="container">
        <div className="preferences-header">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate('/dashboard')}
          >
            <FaArrowLeft /> Back
          </button>
          <h1>
            <FaHeart style={{ color: '#8B1538' }} /> Partner Preferences
          </h1>
          <p className="text-muted">Tell us what you're looking for in your life partner</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="preferences-form">
          {/* Age Range */}
          <div className="form-section">
            <h3>Age Preference</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Minimum Age</label>
                  <input
                    type="number"
                    name="minAge"
                    value={formData.minAge}
                    onChange={handleChange}
                    min="18"
                    max="70"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Maximum Age</label>
                  <input
                    type="number"
                    name="maxAge"
                    value={formData.maxAge}
                    onChange={handleChange}
                    min="18"
                    max="70"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Height Range */}
          <div className="form-section">
            <h3>Height Preference (feet)</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Minimum Height</label>
                  <input
                    type="number"
                    step="0.1"
                    name="minHeightFeet"
                    value={formData.minHeightFeet}
                    onChange={handleChange}
                    min="4"
                    max="7"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Maximum Height</label>
                  <input
                    type="number"
                    step="0.1"
                    name="maxHeightFeet"
                    value={formData.maxHeightFeet}
                    onChange={handleChange}
                    min="4"
                    max="7"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Other Preferences */}
          <div className="form-section">
            <h3>Other Preferences</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Marital Status</label>
                  <select
                    name="maritalStatusId"
                    value={formData.maritalStatusId}
                    onChange={handleChange}
                  >
                    <option value="">Any</option>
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
                    <option value="">Any</option>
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
                  <label>Country</label>
                  <select name="countryId" value={formData.countryId} onChange={handleChange}>
                    <option value="">Any</option>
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
                  <label>Education</label>
                  <select name="educationId" value={formData.educationId} onChange={handleChange}>
                    <option value="">Any</option>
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
                    <option value="">Any</option>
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

          {/* Submit */}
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
                  <FaSpinner className="spinner" /> Saving...
                </>
              ) : (
                <>
                  <FaSave /> Save Preferences
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PartnerPreferences;
