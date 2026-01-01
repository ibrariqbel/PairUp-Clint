import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaUserCheck,
  FaShieldAlt,
  FaHeart,
  FaStar,
  FaUsers,
  FaArrowRight,
  FaPlay,
} from 'react-icons/fa';
import HeroSection from '../components/home/HeroSection';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <HeroSection />

      {/* Quick Stats Section */}
      <section className="quick-stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="quick-stat">
              <div className="stat-icon">
                <FaUsers />
              </div>
              <h3>50,000+</h3>
              <p>Active Members</p>
            </div>
            <div className="quick-stat">
              <div className="stat-icon">
                <FaHeart />
              </div>
              <h3>15,000+</h3>
              <p>Success Stories</p>
            </div>
            <div className="quick-stat">
              <div className="stat-icon">
                <FaStar />
              </div>
              <h3>4.8★</h3>
              <p>User Rating</p>
            </div>
            <div className="quick-stat">
              <div className="stat-icon">
                <FaUserCheck />
              </div>
              <h3>100%</h3>
              <p>Verified Profiles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Profiles Section */}
      <section className="featured-profiles-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Meet Your Potential Matches</h2>
            <p className="section-subtitle">
              Discover verified profiles of singles looking for meaningful relationships
            </p>
          </div>

          <div className="profiles-grid">
            <div className="profile-card romantic-glow transparent-image-effect">
              <div className="profile-image">
                <img src={require('../Images/s1.png')} alt="Profile" />
                <div className="profile-badge">
                  <FaUserCheck />
                </div>
              </div>
              <div className="profile-info">
                <h3>Sarah, 28</h3>
                <p>Software Engineer</p>
                <div className="profile-tags">
                  <span>Family Oriented</span>
                  <span>Travel Lover</span>
                </div>
              </div>
            </div>

            <div className="profile-card romantic-glow transparent-image-effect">
              <div className="profile-image">
                <img src={require('../Images/s2.png')} alt="Profile" />
                <div className="profile-badge">
                  <FaUserCheck />
                </div>
              </div>
              <div className="profile-info">
                <h3>Ahmed, 32</h3>
                <p>Business Analyst</p>
                <div className="profile-tags">
                  <span>Fitness Enthusiast</span>
                  <span>Book Lover</span>
                </div>
              </div>
            </div>

            <div className="profile-card romantic-glow transparent-image-effect sparkle-effect">
              <div className="profile-image">
                <img src={require('../Images/s3.png')} alt="Profile" />
                <div className="profile-badge">
                  <FaUserCheck />
                </div>
              </div>
              <div className="profile-info">
                <h3>Priya, 26</h3>
                <p>Marketing Manager</p>
                <div className="profile-tags">
                  <span>Creative</span>
                  <span>Foodie</span>
                </div>
              </div>
            </div>

            <div className="profile-card romantic-glow transparent-image-effect">
              <div className="profile-image">
                <img src={require('../Images/s4.png')} alt="Profile" />
                <div className="profile-badge">
                  <FaUserCheck />
                </div>
              </div>
              <div className="profile-info">
                <h3>David, 30</h3>
                <p>Doctor</p>
                <div className="profile-tags">
                  <span>Compassionate</span>
                  <span>Music Lover</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              className="btn btn-primary-gradient btn-lg"
              onClick={() => navigate('/register')}
            >
              View More Profiles <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="why-choose-content">
                <h2 className="section-title">Why Pair Up?</h2>
                <p className="section-subtitle">
                  We're not just another dating app. We're your trusted partner in finding lasting
                  love.
                </p>

                <div className="features-list">
                  <div className="feature-item">
                    <div className="feature-icon">
                      <FaShieldAlt />
                    </div>
                    <div className="feature-content">
                      <h4>100% Verified Profiles</h4>
                      <p>
                        Every profile goes through our rigorous verification process for your
                        safety.
                      </p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <div className="feature-icon">
                      <FaHeart />
                    </div>
                    <div className="feature-content">
                      <h4>Smart AI Matching</h4>
                      <p>
                        Our advanced algorithm finds compatible matches based on your preferences
                        and values.
                      </p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <div className="feature-icon">
                      <FaStar />
                    </div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>
                        Our dedicated team is always here to help you on your journey to finding
                        love.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="why-choose-image transparent-image-effect sparkle-effect">
                <img src={require('../Images/s5.png')} alt="Happy Couple" />
                <div className="image-overlay">
                  <div className="play-button" onClick={() => console.log('Play video')}>
                    <FaPlay />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="home-cta-section">
        <div className="romantic-hearts">
          <div className="floating-heart">💖</div>
          <div className="floating-heart">💕</div>
          <div className="floating-heart">💗</div>
          <div className="floating-heart">💖</div>
          <div className="floating-heart">💕</div>
          <div className="floating-heart">💗</div>
          <div className="floating-heart">💖</div>
          <div className="floating-heart">💕</div>
        </div>
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Find Your Soulmate?</h2>
            <p>Join thousands of singles who found love through Journey of Heart</p>
            <div className="cta-buttons">
              <button
                className="btn btn-primary-gradient btn-lg romantic-glow"
                onClick={() => navigate('/register')}
              >
                Start Your Journey <FaHeart />
              </button>
              <button
                className="btn btn-outline-light btn-lg"
                onClick={() => navigate('/browse-profiles')}
              >
                Browse Profiles
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
