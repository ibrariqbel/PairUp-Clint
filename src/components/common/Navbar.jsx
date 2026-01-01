import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaHeart, FaUser, FaSignOutAlt, FaCamera } from 'react-icons/fa';
import { useAuth } from '../../context/Store';
import Button from './Button';
import './Navbar.css';
import { authAPI } from '../../services/api';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, logout, user, checkAuth } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      navigate('/');
      closeMobileMenu();
    }
  };

  const handleNavigation = (path) => {
    navigate(path);
    closeMobileMenu();
  };

  const handleImageClick = (e) => {
    e.stopPropagation();
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('image', file);
      try {
        await authAPI.uploadProfilePicture(formData);
        await checkAuth(); // Refresh user data to show new image
      } catch (error) {
        console.error('Error uploading image:', error);
        alert('Failed to upload image. Please try again.');
      }
    }
  };

  const displayName = user?.username || user?.fullName || user?.name || user?.email || 'User';
  const avatarUrl =
    user?.profilePicUrl ||
    user?.profile?.photoUrl ||
    user?.avatarUrl ||
    `https://ui-avatars.com/api/?background=ff6b6b&color=fff&name=${encodeURIComponent(displayName)}`;

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <FaHeart className="logo-icon" />
          <span className="logo-text">Pair Up</span>
        </Link>

        {/* Desktop Menu */}
        <ul className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li className="navbar-item">
            <Link to="/" className="navbar-link" onClick={closeMobileMenu}>
              Home
            </Link>
          </li>
          <li className="navbar-item">
            <Link to="/dashboard/find-matches" className="navbar-link" onClick={closeMobileMenu}>
              Find Matches
            </Link>
          </li>
          <li className="navbar-item">
            <Link to="/success-stories" className="navbar-link" onClick={closeMobileMenu}>
              Success Stories
            </Link>
          </li>
          <li className="navbar-item">
            <Link to="/about-us" className="navbar-link" onClick={closeMobileMenu}>
              About Us
            </Link>
          </li>

          {/* Mobile Menu Buttons */}
          {isMobileMenuOpen && (
            <div className="navbar-mobile-buttons">
              {isAuthenticated ? (
                <>
                  <Button
                    variant="secondary"
                    size="medium"
                    onClick={() => handleNavigation('/dashboard')}
                    icon={<FaUser />}
                    fullWidth
                  >
                    Dashboard
                  </Button>
                  <Button
                    variant="primary"
                    size="medium"
                    onClick={handleLogout}
                    icon={<FaSignOutAlt />}
                    fullWidth
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="secondary"
                    size="medium"
                    onClick={() => handleNavigation('/login')}
                    fullWidth
                    className="navbar-auth-btn"
                  >
                    Login
                  </Button>
                  <Button
                    variant="secondary"
                    size="medium"
                    onClick={() => handleNavigation('/register')}
                    fullWidth
                    className="navbar-auth-btn"
                  >
                    Register Free
                  </Button>
                </>
              )}
            </div>
          )}
        </ul>

        {/* Desktop Auth / User Info */}
        <div className="navbar-auth">
          {isAuthenticated ? (
            <>
              <div className="navbar-user">
                <div
                  className="navbar-user-avatar-container"
                  onClick={handleImageClick}
                  title="Click to change profile picture"
                >
                  <img src={avatarUrl} alt={displayName} className="navbar-user-avatar" />
                  <div className="avatar-overlay">
                    <FaCamera size={12} color="white" />
                  </div>
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                  accept="image/*"
                />
                <span className="navbar-user-name" onClick={() => navigate('/dashboard')}>
                  {displayName}
                </span>
              </div>
              <Button
                variant="primary"
                size="xsmall"
                onClick={handleLogout}
                icon={<FaSignOutAlt />}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="secondary"
                size="small"
                onClick={() => navigate('/login')}
                className="navbar-auth-btn"
              >
                Login
              </Button>
              <Button
                variant="secondary"
                size="small"
                onClick={() => navigate('/register')}
                className="navbar-auth-btn"
              >
                Register Free
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="navbar-toggle" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? (
            <FaTimes className="toggle-icon" />
          ) : (
            <FaBars className="toggle-icon" />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
