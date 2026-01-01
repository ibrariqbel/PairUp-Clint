import React from 'react';
import { FaHeart, FaShieldAlt, FaUsers, FaStar, FaCheckCircle, FaHandshake } from 'react-icons/fa';
import Button from '../components/common/Button';
import './AboutUs.css';

const AboutUs = () => {
  const values = [
    {
      icon: <FaHeart />,
      title: 'Genuine Connections',
      description:
        'We believe in fostering authentic relationships based on shared values, respect, and understanding.',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Privacy & Security',
      description:
        'Your privacy is our top priority. We use advanced security measures to protect your personal information.',
    },
    {
      icon: <FaUsers />,
      title: 'Family Values',
      description:
        'We understand the importance of family in Pakistani culture and facilitate family-oriented matchmaking.',
    },
    {
      icon: <FaStar />,
      title: 'Quality Profiles',
      description:
        'Every profile is verified to ensure authenticity and provide you with genuine matches.',
    },
  ];

  const features = [
    'Verified profiles with background checks',
    'Advanced matching algorithm',
    'Privacy-focused platform',
    'Family involvement options',
    '24/7 customer support',
    'Mobile-friendly interface',
    'Secure messaging system',
    'Profile visibility controls',
  ];

  const team = [
    {
      name: 'Muhammad Ahmed',
      role: 'Founder & CEO',
      image: '/images/team1.jpg',
      description: 'Passionate about bringing families together through technology.',
    },
    {
      name: 'Fatima Khan',
      role: 'Head of Operations',
      image: '/images/team2.jpg',
      description: 'Ensuring smooth operations and excellent customer service.',
    },
    {
      name: 'Ali Hassan',
      role: 'Technology Lead',
      image: '/images/team3.jpg',
      description: 'Building secure and user-friendly matrimonial solutions.',
    },
    {
      name: 'Ayesha Malik',
      role: 'Customer Relations',
      image: '/images/team4.jpg',
      description: 'Dedicated to helping members find their perfect match.',
    },
  ];

  const milestones = [
    {
      year: '2020',
      event: 'Journey of Heart Founded',
      description: 'Started with a vision to revolutionize matrimonial services in Pakistan',
    },
    {
      year: '2021',
      event: '1000+ Success Stories',
      description: 'Celebrated our first thousand happy couples',
    },
    {
      year: '2022',
      event: '50+ Cities Coverage',
      description: 'Expanded our services across Pakistan',
    },
    {
      year: '2023',
      event: '10,000+ Active Members',
      description: "Became Pakistan's most trusted matrimonial platform",
    },
  ];

  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="page-title">About Journey of Heart</h1>
            <p className="page-subtitle">
              Pakistan's most trusted matrimonial platform, dedicated to helping you find your
              perfect life partner
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                At Journey of Heart, we believe that finding a life partner is one of the most
                important decisions you'll ever make. Our mission is to make this journey easier,
                safer, and more meaningful by providing a platform that respects Pakistani cultural
                values while embracing modern technology.
              </p>
              <p>
                We are committed to creating genuine connections between individuals and families,
                ensuring that every match is based on compatibility, shared values, and mutual
                respect.
              </p>
            </div>
            <div className="mission-image">
              <img
                src="/images/mission.jpg"
                alt="Our Mission"
                onError={(e) => {
                  e.target.src = '/images/default-mission.jpg';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </div>

          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-content">
            <div className="features-text">
              <h2>Why Choose Pair Up?</h2>
              <p>
                We offer a comprehensive matrimonial service that combines traditional values with
                modern technology.
              </p>
              <ul className="features-list">
                {features.map((feature, index) => (
                  <li key={index}>
                    <FaCheckCircle className="check-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant="primary" size="large">
                Get Started Today
              </Button>
            </div>
            <div className="features-image">
              <img
                src="/images/features.jpg"
                alt="Features"
                onError={(e) => {
                  e.target.src = '/images/default-features.jpg';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Journey</h2>
            <p>Milestones that shaped our success</p>
          </div>

          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3>{milestone.event}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Team</h2>
            <p>Dedicated professionals working to bring families together</p>
          </div>

          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img
                    src={member.image}
                    alt={member.name}
                    onError={(e) => {
                      e.target.src = '/images/default-avatar.jpg';
                    }}
                  />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">
                <FaUsers />
              </div>
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Active Members</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaHeart />
              </div>
              <div className="stat-number">5,000+</div>
              <div className="stat-label">Success Stories</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaShieldAlt />
              </div>
              <div className="stat-number">100%</div>
              <div className="stat-label">Verified Profiles</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaHandshake />
              </div>
              <div className="stat-number">98%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Begin Your Journey?</h2>
            <p>Join thousands of happy couples who found their perfect match with us</p>
            <div className="cta-buttons">
              <Button variant="white" size="large">
                Register Now
              </Button>
              <Button variant="secondary" size="large">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
