import React from 'react';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categories = [
    {
      name: 'Computer Science',
      description: 'Programming, Algorithms, Data Structures, Software Engineering',
      resourceCount: 320,
      icon: '💻',
      color: '#007bff'
    },
    {
      name: 'Mathematics',
      description: 'Calculus, Algebra, Statistics, Discrete Mathematics',
      resourceCount: 280,
      icon: '📐',
      color: '#28a745'
    },
    {
      name: 'Physics',
      description: 'Classical Mechanics, Quantum Physics, Thermodynamics, Electromagnetism',
      resourceCount: 190,
      icon: '⚛️',
      color: '#dc3545'
    },
    {
      name: 'Chemistry',
      description: 'Organic Chemistry, Inorganic Chemistry, Biochemistry, Physical Chemistry',
      resourceCount: 175,
      icon: '🧪',
      color: '#6f42c1'
    },
    {
      name: 'Biology',
      description: 'Genetics, Microbiology, Ecology, Human Anatomy',
      resourceCount: 210,
      icon: '🧬',
      color: '#20c997'
    },
    {
      name: 'Engineering',
      description: 'Mechanical, Electrical, Civil, Chemical Engineering',
      resourceCount: 245,
      icon: '⚙️',
      color: '#fd7e14'
    },
    {
      name: 'Literature',
      description: 'English Literature, World Literature, Poetry, Drama',
      resourceCount: 165,
      icon: '📖',
      color: '#e83e8c'
    },
    {
      name: 'History',
      description: 'World History, Ancient Civilizations, Modern History',
      resourceCount: 140,
      icon: '📜',
      color: '#6c757d'
    },
    {
      name: 'Artificial Intelligence',
      description: 'Machine Learning, Neural Networks, Computer Vision, NLP',
      resourceCount: 95,
      icon: '🤖',
      color: '#17a2b8'
    },
    {
      name: 'Business',
      description: 'Management, Marketing, Finance, Entrepreneurship',
      resourceCount: 180,
      icon: '💼',
      color: '#ffc107'
    },
    {
      name: 'Medicine',
      description: 'Anatomy, Pharmacology, Surgery, Medical Research',
      resourceCount: 155,
      icon: '🏥',
      color: '#dc3545'
    },
    {
      name: 'Psychology',
      description: 'Cognitive Psychology, Clinical Psychology, Developmental Psychology',
      resourceCount: 120,
      icon: '🧠',
      color: '#6f42c1'
    }
  ];

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>Browse Categories</h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px' }}>
        Explore educational resources organized by subject categories
      </p>

      <div className="resource-grid">
        {categories.map((category, index) => (
          <div 
            key={index} 
            className="card" 
            style={{ 
              textAlign: 'center',
              borderLeft: `4px solid ${category.color}`,
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>{category.icon}</div>
            <h3 style={{ color: category.color, marginBottom: '10px' }}>{category.name}</h3>
            <p style={{ marginBottom: '15px', color: '#666' }}>{category.description}</p>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginTop: '20px'
            }}>
              <span style={{ 
                background: category.color, 
                color: 'white', 
                padding: '4px 12px', 
                borderRadius: '15px',
                fontSize: '12px'
              }}>
                {category.resourceCount} resources
              </span>
              <Link 
                to={`/resources?category=${category.name}`}
                className="btn btn-primary"
                style={{ padding: '5px 15px', fontSize: '12px' }}
              >
                Browse
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div style={{ 
        background: '#f8f9fa', 
        padding: '30px', 
        borderRadius: '10px',
        textAlign: 'center',
        marginTop: '50px'
      }}>
        <h3>Can't find what you're looking for?</h3>
        <p>Suggest new categories or request specific resources</p>
        <Link to="/contact" className="btn btn-primary">Contact Us</Link>
      </div>
    </div>
  );
};

export default Categories;
