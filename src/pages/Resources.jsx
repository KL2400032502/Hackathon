import React, { useState } from 'react';

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const resources = [
    {
      id: 1,
      title: 'Introduction to Computer Science',
      type: 'textbook',
      category: 'Computer Science',
      description: 'A comprehensive introduction to computer science concepts and programming fundamentals.',
      author: 'Dr. John Smith',
      pages: 450,
      rating: 4.5
    },
    {
      id: 2,
      title: 'Advanced Machine Learning Research',
      type: 'research',
      category: 'Artificial Intelligence',
      description: 'Recent advances in machine learning algorithms and their applications in various domains.',
      author: 'Prof. Sarah Johnson',
      pages: 25,
      rating: 4.2
    },
    {
      id: 3,
      title: 'Calculus Study Guide',
      type: 'guide',
      category: 'Mathematics',
      description: 'Complete study guide covering differential and integral calculus with practice problems.',
      author: 'Dr. Michael Brown',
      pages: 120,
      rating: 4.8
    },
    {
      id: 4,
      title: 'Organic Chemistry Textbook',
      type: 'textbook',
      category: 'Chemistry',
      description: 'Comprehensive coverage of organic chemistry principles and laboratory techniques.',
      author: 'Dr. Emily Davis',
      pages: 680,
      rating: 4.3
    },
    {
      id: 5,
      title: 'Quantum Physics Research Paper',
      type: 'research',
      category: 'Physics',
      description: 'Groundbreaking research on quantum entanglement and its practical applications.',
      author: 'Dr. Robert Wilson',
      pages: 18,
      rating: 4.7
    },
    {
      id: 6,
      title: 'Biology Lab Manual',
      type: 'guide',
      category: 'Biology',
      description: 'Step-by-step laboratory procedures and experiments for biology students.',
      author: 'Dr. Lisa Garcia',
      pages: 95,
      rating: 4.4
    }
  ];

  const categories = ['all', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Artificial Intelligence'];

  const filteredResources = resources.filter(resource => 
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === 'all' || resource.category === selectedCategory)
  );

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Educational Resources</h1>
      
      {/* Search and Filter */}
      <div className="card">
        <div className="form-group">
          <input
            type="text"
            placeholder="🔍 Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-bar"
          />
        </div>
        
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
          <label><strong>Filter by Category:</strong></label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ padding: '8px', borderRadius: '5px' }}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
          <span style={{ color: '#666' }}>
            Showing {filteredResources.length} of {resources.length} resources
          </span>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="resource-grid">
        {filteredResources.map(resource => (
          <div key={resource.id} className="resource-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
              <span className={`resource-type type-${resource.type}`}>
                {resource.type.toUpperCase()}
              </span>
              <span style={{ 
                background: '#007bff', 
                color: 'white', 
                padding: '2px 8px', 
                borderRadius: '10px', 
                fontSize: '12px' 
              }}>
                {resource.pages} {resource.type === 'research' ? 'pages' : 'pages'}
              </span>
            </div>
            
            <h3 style={{ marginBottom: '10px' }}>{resource.title}</h3>
            <p style={{ color: '#666', marginBottom: '10px' }}>by {resource.author}</p>
            <p style={{ marginBottom: '15px' }}>{resource.description}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ 
                background: '#28a745', 
                color: 'white', 
                padding: '2px 8px', 
                borderRadius: '10px', 
                fontSize: '12px' 
              }}>
                {resource.category}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ color: '#ffc107' }}>⭐</span>
                <span>{resource.rating}</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button className="btn btn-primary" style={{ flex: 1 }}>📥 Download</button>
              <button className="btn btn-secondary">👁️ Preview</button>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="card" style={{ textAlign: 'center' }}>
          <h3>No resources found</h3>
          <p>Try adjusting your search criteria or browse all categories.</p>
        </div>
      )}
    </div>
  );
};

export default Resources;