import React, { useState } from 'react';
import { FaHeart, FaQuoteLeft, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import Button from '../components/common/Button';
import './SuccessStories.css';

// Import hero image
import heroImage from '../Images/image.png';

// Import story images
import s1 from '../Images/s1.png';
import s2 from '../Images/s2.png';
import s3 from '../Images/s3.png';
import s4 from '../Images/s4.png';
import s5 from '../Images/s5.png';

const fallbackImage = 'https://via.placeholder.com/400x300?text=Image+Not+Found';

const SuccessStories = () => {
  const [selectedStory, setSelectedStory] = useState(null);

  const stories = [
    {
      id: 1,
      coupleName: 'Ahmed & Fatima',
      location: 'Karachi, Pakistan',
      marriageDate: 'June 15, 2023',
      image: s1,
      story:
        "As medical professionals with busy schedules, we never thought we'd find time for love. Pair Up's compatibility matching connected us despite our hectic lives. Our shared passion for medicine and helping others brought us closer, and now we run a joint practice together in Karachi.",
      testimonial:
        "From the first message to our nikkah, everything felt right. The platform's privacy features made our families feel secure throughout the process.",
      rating: 5,
    },
    {
      id: 2,
      coupleName: 'Ali & Ayesha',
      location: 'Lahore, Pakistan',
      marriageDate: 'March 20, 2023',
      image: s2,
      story:
        "Coming from traditional families, we were looking for a halal way to find our life partners. Journey of Heart's family-involved approach made the process comfortable for everyone.",
      testimonial:
        "The detailed profiles and family verification gave us confidence. We're now happily married and expecting our first child!",
      rating: 5,
    },
    {
      id: 3,
      coupleName: 'Hassan & Zainab',
      location: 'Islamabad, Pakistan',
      marriageDate: 'September 10, 2023',
      image: s3,
      story:
        'As revert Muslims, we were looking for understanding partners who would respect our journey.',
      testimonial:
        'Alhamdulillah, we found exactly what we were looking for. The platform matched us based on deen and values.',
      rating: 5,
    },
    {
      id: 4,
      coupleName: 'Bilal & Maryam',
      location: 'Multan, Pakistan',
      marriageDate: 'December 5, 2023',
      image: s4,
      story:
        'After years of searching, we found each other through Journey of Heart. Our shared love for Sufi poetry made our connection special.',
      testimonial: 'At 35+, we had almost given up. Thank you for making our dreams come true!',
      rating: 5,
    },
    {
      id: 5,
      coupleName: 'Omar & Aisha',
      location: 'Faisalabad, Pakistan',
      marriageDate: 'February 14, 2024',
      image: s5,
      story:
        'As entrepreneurs, we needed someone who understood our lifestyle. This platform helped us match our goals easily.',
      testimonial:
        "The business verification feature gave us confidence in each other's backgrounds.",
      rating: 5,
    },
  ];

  const stats = [
    { number: '5000+', label: 'Happy Couples' },
    { number: '98%', label: 'Success Rate' },
    { number: '10000+', label: 'Active Members' },
    { number: '50+', label: 'Cities Covered' },
  ];

  return (
    <div className="success-stories-page">
      {/* HERO SECTION */}
      <section className="stories-hero">
        <div className="container hero-container">
          <div className="hero-text">
            <FaHeart className="hero-heart-icon" />
            <h1 className="page-title">Success Stories</h1>
            <p className="page-subtitle">
              Real couples, real love stories. See how Journey of Heart has helped thousands find
              their perfect match.
            </p>
          </div>

          <div className="hero-image-wrapper">
            <img src={heroImage} alt="Success Stories" className="hero-image" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="stories-section">
        <div className="container">
          <div className="section-header">
            <h2>Hear From Our Happy Couples</h2>
            <p>These beautiful love stories inspire us every day</p>
          </div>

          <div className="stories-grid">
            {stories.map((story) => (
              <div key={story.id} className="story-card">
                <div className="story-image-wrapper">
                  <img
                    src={story.image}
                    alt={story.coupleName}
                    className="story-image"
                    onError={(e) => (e.target.src = fallbackImage)}
                  />
                  <div className="story-overlay">
                    <FaHeart className="overlay-heart" />
                  </div>
                </div>

                <div className="story-content">
                  <h3 className="couple-name">{story.coupleName}</h3>

                  <div className="story-meta">
                    <span className="meta-item">
                      <FaMapMarkerAlt /> {story.location}
                    </span>
                    <span className="meta-item">
                      <FaCalendarAlt /> {story.marriageDate}
                    </span>
                  </div>

                  <div className="story-quote">
                    <FaQuoteLeft className="quote-icon" />
                    <p>{story.testimonial}</p>
                  </div>

                  <Button
                    variant="primary"
                    size="medium"
                    fullWidth
                    onClick={() => setSelectedStory(story)}
                  >
                    Read Full Story
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Write Your Own Success Story?</h2>
            <p>Join thousands of happy couples who found their perfect match on Journey of Heart</p>
            <div className="cta-buttons">
              <Button variant="white" size="large">
                Get Started Free
              </Button>
              <Button variant="secondary" size="large">
                Browse Profiles
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Story Modal */}
      {selectedStory && (
        <div className="story-modal" onClick={() => setSelectedStory(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedStory(null)}>
              ×
            </button>

            <div className="modal-image">
              <img
                src={selectedStory.image}
                alt={selectedStory.coupleName}
                onError={(e) => (e.target.src = fallbackImage)}
              />
            </div>

            <div className="modal-body">
              <h2>{selectedStory.coupleName}</h2>

              <div className="modal-meta">
                <span>
                  <FaMapMarkerAlt /> {selectedStory.location}
                </span>
                <span>
                  <FaCalendarAlt /> {selectedStory.marriageDate}
                </span>
              </div>

              <div className="modal-story">
                <h3>Our Story</h3>
                <p>{selectedStory.story}</p>
              </div>

              <div className="modal-testimonial">
                <FaQuoteLeft className="quote-icon" />
                <p>{selectedStory.testimonial}</p>
              </div>

              <div className="modal-rating">
                {[...Array(selectedStory.rating)].map((_, i) => (
                  <FaHeart key={i} className="rating-heart" />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuccessStories;
