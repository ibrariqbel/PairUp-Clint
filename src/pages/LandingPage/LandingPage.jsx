import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaUserCheck,
  FaShieldAlt,
  FaMobileAlt,
  FaHeart,
  FaStar,
  FaUsers,
  FaArrowRight,
  FaCheckCircle,
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from 'react-icons/fa';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="row justify-content-center text-center">
            <div className="col-lg-10">
              <div className="hero-text">
                <h1 className="hero-title">
                  Find Your Perfect
                  <span className="gradient-text"> Life Partner</span>
                </h1>
                <p className="hero-subtitle mx-auto" style={{ maxWidth: '700px' }}>
                  Join thousands of happy couples who found their soulmate through Journey of Heart.
                  Your perfect match is just a click away!
                </p>

                <div className="hero-stats justify-content-center mb-5">
                  <div className="stat-item">
                    <FaUsers className="stat-icon" />
                    <div className="text-start">
                      <h4>50,000+</h4>
                      <p>Active Users</p>
                    </div>
                  </div>
                  <div className="stat-item">
                    <FaHeart className="stat-icon" />
                    <div className="text-start">
                      <h4>15,000+</h4>
                      <p>Success Stories</p>
                    </div>
                  </div>
                  <div className="stat-item">
                    <FaStar className="stat-icon" />
                    <div className="text-start">
                      <h4>4.8/5</h4>
                      <p>User Rating</p>
                    </div>
                  </div>
                </div>

                <div className="hero-buttons justify-content-center">
                  <Link to="/register" className="btn btn-primary-gradient btn-lg">
                    Create Free Profile <FaArrowRight />
                  </Link>
                  <Link to="/login" className="btn btn-outline-light btn-lg">
                    Login
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Why Choose Pair Up?</h2>
            <p className="section-subtitle">
              We provide the best matchmaking experience with advanced features
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <FaUserCheck />
                </div>
              </div>
              <h3>Verified Profiles</h3>
              <p>
                Every profile is manually verified to ensure authenticity and trust. Your safety is
                our priority.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <FaShieldAlt />
                </div>
              </div>
              <h3>Privacy Protection</h3>
              <p>
                Your privacy is our top priority. We protect your personal information with
                bank-grade security.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <FaMobileAlt />
                </div>
              </div>
              <h3>Mobile Friendly</h3>
              <p>Connect with matches on the go. Our platform is optimized for all devices.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <FaHeart />
                </div>
              </div>
              <h3>Smart Matching</h3>
              <p>Our AI-powered algorithm finds compatible matches based on your preferences.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <FaStar />
                </div>
              </div>
              <h3>Premium Support</h3>
              <p>24/7 customer support to help you throughout your journey to finding love.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <FaUsers />
                </div>
              </div>
              <h3>Success Stories</h3>
              <p>
                Join thousands of happy couples who found their perfect match through our platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Find your perfect match in just 3 simple steps</p>
          </div>
          <div className="steps-container">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-icon">
                <FaUserCheck />
              </div>
              <h3>Create Profile</h3>
              <p>Sign up and create your detailed profile with your preferences and expectations</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-icon">
                <FaHeart />
              </div>
              <h3>Find Matches</h3>
              <p>Browse through verified profiles that match your criteria and preferences</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-icon">
                <FaStar />
              </div>
              <h3>Connect & Chat</h3>
              <p>Start meaningful conversations and build connections with your matches</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories with Enhanced Design */}
      <section className="success-stories-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Real Love Stories</h2>
            <p className="section-subtitle">
              Discover how thousands found their perfect match through Pair Up
            </p>
          </div>

          <div className="success-stories-grid">
            <div className="story-card">
              <div className="story-image">
                <img src={require('../../Images/s1.png')} alt="Success Story 1" />
                <div className="story-overlay">
                  <div className="story-rating">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="story-content">
                <h3>Sarah & Ahmed</h3>
                <p className="story-date">Married December 2024</p>
                <p className="story-text">
                  "We connected instantly through the platform. The verification process made us
                  feel safe, and within 3 months we knew we were meant for each other!"
                </p>
                <div className="story-stats">
                  <span>
                    <FaHeart /> Matched in 2 weeks
                  </span>
                  <span>
                    <FaStar /> Perfect compatibility
                  </span>
                </div>
              </div>
            </div>

            <div className="story-card">
              <div className="story-image">
                <img src={require('../../Images/s2.png')} alt="Success Story 2" />
                <div className="story-overlay">
                  <div className="story-rating">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="story-content">
                <h3>Priya & Raj</h3>
                <p className="story-date">Married October 2024</p>
                <p className="story-text">
                  "The smart matching algorithm brought us together. We share the same values and
                  dreams!"
                </p>
              </div>
            </div>

            <div className="story-card">
              <div className="story-image">
                <img src={require('../../Images/s3.png')} alt="Success Story 3" />
                <div className="story-overlay">
                  <div className="story-rating">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="story-content">
                <h3>Lisa & John</h3>
                <p className="story-date">Married August 2024</p>
                <p className="story-text">
                  "Found my best friend and soulmate. The journey was beautiful from day one!"
                </p>
              </div>
            </div>

            <div className="story-card">
              <div className="story-image">
                <img src={require('../../Images/s4.png')} alt="Success Story 4" />
                <div className="story-overlay">
                  <div className="story-rating">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="story-content">
                <h3>Maya & David</h3>
                <p className="story-date">Married June 2024</p>
                <p className="story-text">
                  "Cross-cultural love made possible. We're grateful for this amazing platform!"
                </p>
              </div>
            </div>
          </div>

          <div className="success-stats">
            <div className="success-stat">
              <div className="stat-icon">
                <FaHeart />
              </div>
              <h3>15,000+</h3>
              <p>Happy Couples</p>
            </div>
            <div className="success-stat">
              <div className="stat-icon">
                <FaStar />
              </div>
              <h3>98%</h3>
              <p>Success Rate</p>
            </div>
            <div className="success-stat">
              <div className="stat-icon">
                <FaUsers />
              </div>
              <h3>3 Months</h3>
              <p>Average Match Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Find Your Perfect Match?</h2>
            <p>Join thousands of singles who trust us to help them find love</p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary-gradient btn-lg">
                Create Free Profile <FaArrowRight />
              </Link>
              <Link to="/login" className="btn btn-outline-light btn-lg">
                Already have an account? Login
              </Link>
            </div>
            <div className="cta-features">
              <div className="cta-feature">
                <FaCheckCircle /> Free Registration
              </div>
              <div className="cta-feature">
                <FaCheckCircle /> Verified Profiles
              </div>
              <div className="cta-feature">
                <FaCheckCircle /> 100% Privacy
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
