import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero-section" style={{ 
        textAlign: 'center', 
        padding: '80px 0', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: '10px',
        marginBottom: '40px'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Access Educational Resources Anytime, Anywhere</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
          Discover textbooks, research papers, study guides and more to enhance your learning and research.
        </p>
        
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          
          {/* 🔽 DROPDOWN ADDED INSTEAD OF SEARCH BAR */}
          <select 
            className="search-bar"
            style={{
              marginBottom: '20px',
              width: '100%',
              padding: '12px',
              fontSize: '1rem',
              borderRadius: '8px',
              border: 'none'
            }}
          >
            <option value="">Select Resource Type</option>
            <option value="research-papers">Research Papers</option>
            <option value="guides">Guides</option>
            <option value="textbooks">Textbooks</option>
          </select>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <Link to="/resources" className="btn btn-primary">Browse Resources</Link>
            <Link to="/register" className="btn btn-secondary">Get Started</Link>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section style={{ marginBottom: '50px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Featured Resources</h2>
        <div className="resource-grid">
          {[
            { title: 'Textbooks', desc: 'Comprehensive textbooks for all subjects', icon: '📚', count: '500+' },
            { title: 'Research Papers', desc: 'Latest academic research papers', icon: '📄', count: '1200+' },
            { title: 'Study Guides', desc: 'Exam preparation materials', icon: '📖', count: '300+' },
            { title: 'Video Lectures', desc: 'Educational video content', icon: '🎥', count: '200+' },
            { title: 'Case Studies', desc: 'Real-world case analysis', icon: '🔍', count: '150+' },
            { title: 'Lab Manuals', desc: 'Practical laboratory guides', icon: '🧪', count: '80+' }
          ].map((resource, index) => (
            <div key={index} className="card" style={{ textAlign: 'center', padding: '30px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>{resource.icon}</div>
              <h3>{resource.title}</h3>
              <p style={{ margin: '10px 0' }}>{resource.desc}</p>
              <strong style={{ color: '#007bff' }}>{resource.count} Resources</strong>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ 
        background: '#f8f9fa', 
        padding: '50px', 
        borderRadius: '10px',
        textAlign: 'center',
        marginBottom: '50px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ fontSize: '2.5rem', color: '#007bff' }}>2,430+</h3>
            <p>Educational Resources</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', color: '#28a745' }}>15,000+</h3>
            <p>Registered Users</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', color: '#ffc107' }}>50+</h3>
            <p>Categories</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', color: '#dc3545' }}>24/7</h3>
            <p>Access Available</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
