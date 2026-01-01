import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaHeart, FaPlay, FaUsers, FaStar, FaShieldAlt } from 'react-icons/fa';
import Button from '../common/Button';
import heroImage from '../../Images/image.png';
import './HeroSection.css';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="hero-text">
              <div className="hero-badge">
                <FaStar className="badge-icon" />
                <span>Trusted by 50,000+ Singles</span>
              </div>
              <h1 className="hero-title">
                Find Your <span className="highlight">Perfect Life Partner</span>
              </h1>
              <p className="hero-subtitle">
                Where hearts meet, bonds form, and love stories begin. Join thousands of verified
                profiles seeking meaningful relationships with advanced matching technology.
              </p>

              <div className="hero-features">
                <div className="feature-item">
                  <FaShieldAlt className="feature-icon" />
                  <span>100% Verified Profiles</span>
                </div>
                <div className="feature-item">
                  <FaUsers className="feature-icon" />
                  <span>Smart AI Matching</span>
                </div>
                <div className="feature-item">
                  <FaStar className="feature-icon" />
                  <span>Premium Support</span>
                </div>
              </div>

              <div className="hero-buttons">
                <Button
                  variant="primary"
                  size="large"
                  onClick={() => navigate('/register')}
                  icon={<FaHeart />}
                >
                  Start Your Journey
                </Button>
                <Button
                  variant="white"
                  size="large"
                  onClick={() => navigate('/browse-profiles')}
                  icon={<FaSearch />}
                >
                  Browse Profiles
                </Button>
              </div>

              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">50,000+</span>
                  <span className="stat-label">Active Members</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-number">15,000+</span>
                  <span className="stat-label">Success Stories</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-number">4.8★</span>
                  <span className="stat-label">User Rating</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hero-image-section">
              <div className="hero-video-placeholder">
                <img src={heroImage} alt="Happy Couple" className="hero-main-image" />
                <div className="play-button" onClick={() => console.log('Play video')}>
                  <FaPlay />
                </div>
              </div>

              <div className="floating-testimonial">
                <div className="testimonial-content">
                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <p>"Found my soulmate in just 3 months!"</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">S</div>
                    <span>Sarah & Ahmed</span>
                  </div>
                </div>
              </div>

              <div className="floating-stats">
                <div className="stat-card">
                  <FaHeart className="stat-card-icon" />
                  <div>
                    <span className="stat-card-number">2,500+</span>
                    <span className="stat-card-label">Matches This Month</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>
    </section>
  );
};

export default HeroSection;
