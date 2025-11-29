import React from 'react';

const About = () => {
  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>About EduLibrary</h1>

        <div className="card" style={{ marginBottom: '30px' }}>
          <h2>📚 Our Mission</h2>
          <p>
            EduLibrary is dedicated to making quality educational resources accessible to everyone, 
            everywhere. We believe that knowledge should be free and available to all learners, 
            regardless of their background or location.
          </p>
        </div>

        <div className="card" style={{ marginBottom: '30px' }}>
          <h2>🎯 What We Offer</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <div>
              <h4>📖 Comprehensive Collection</h4>
              <p>Thousands of textbooks, research papers, and study guides across all major subjects.</p>
            </div>
            <div>
              <h4>🔍 Advanced Search</h4>
              <p>Powerful search tools to help you find exactly what you need quickly and efficiently.</p>
            </div>
            <div>
              <h4>💾 Easy Access</h4>
              <p>Download resources for offline use or access them anytime from any device.</p>
            </div>
            <div>
              <h4>⭐ Quality Content</h4>
              <p>All resources are carefully curated and reviewed by educational experts.</p>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '30px' }}>
          <h2>👥 Our Team</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem' }}>👨‍🏫</div>
              <h4>Educators</h4>
              <p>Experienced teachers and professors</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem' }}>👨‍🔬</div>
              <h4>Researchers</h4>
              <p>Subject matter experts</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem' }}>👨‍💻</div>
              <h4>Developers</h4>
              <p>Technology enthusiasts</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem' }}>📚</div>
              <h4>Librarians</h4>
              <p>Content curators</p>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '30px' }}>
          <h2>📊 Our Impact</h2>
          <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ color: '#007bff' }}>15,000+</h3>
              <p>Registered Users</p>
            </div>
            <div>
              <h3 style={{ color: '#28a745' }}>50+</h3>
              <p>Countries Served</p>
            </div>
            <div>
              <h3 style={{ color: '#ffc107' }}>2,430+</h3>
              <p>Resources Available</p>
            </div>
            <div>
              <h3 style={{ color: '#dc3545' }}>24/7</h3>
              <p>Accessibility</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>🚀 Join Our Community</h2>
          <p>
            Whether you're a student, educator, or lifelong learner, EduLibrary has something for you. 
            Join our growing community today and take your learning to the next level!
          </p>
          <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
            <button className="btn btn-primary">Register Now</button>
            <button className="btn btn-secondary">Browse Resources</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;