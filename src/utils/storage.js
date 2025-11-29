// Mock storage for educational resources
let resources = JSON.parse(localStorage.getItem('educational_resources')) || [
  {
    id: 1,
    title: 'Introduction to Computer Science',
    type: 'textbook',
    category: 'Computer Science',
    description: 'A comprehensive introduction to computer science concepts and programming.',
    fileUrl: '/sample.pdf',
    uploadDate: '2023-10-01',
    uploader: 'Admin',
    rating: 4.5,
    reviews: [
      { user: 'Student1', rating: 5, comment: 'Excellent textbook!', date: '2023-10-02' },
      { user: 'Student2', rating: 4, comment: 'Very helpful for beginners', date: '2023-10-03' }
    ]
  },
  {
    id: 2,
    title: 'Advanced Machine Learning Research',
    type: 'research',
    category: 'Artificial Intelligence',
    description: 'Recent advances in machine learning algorithms and applications.',
    fileUrl: '/sample.pdf',
    uploadDate: '2023-10-05',
    uploader: 'Dr. Smith',
    rating: 4.2,
    reviews: [
      { user: 'Researcher1', rating: 4, comment: 'Good overview of current trends', date: '2023-10-06' }
    ]
  },
  {
    id: 3,
    title: 'Mathematics Study Guide',
    type: 'guide',
    category: 'Mathematics',
    description: 'Comprehensive study guide covering calculus and linear algebra.',
    fileUrl: '/sample.pdf',
    uploadDate: '2023-10-10',
    uploader: 'Prof. Johnson',
    rating: 4.8,
    reviews: []
  }
];

let categories = ['Computer Science', 'Mathematics', 'Physics', 'Biology', 'Chemistry', 'Engineering', 'Artificial Intelligence', 'Literature'];

export const getResources = () => {
  return resources;
};

export const addResource = (resource) => {
  const newResource = {
    ...resource,
    id: Date.now(),
    uploadDate: new Date().toISOString().split('T')[0],
    rating: 0,
    reviews: []
  };
  resources.push(newResource);
  localStorage.setItem('educational_resources', JSON.stringify(resources));
  return newResource;
};

export const updateResource = (id, updates) => {
  const index = resources.findIndex(resource => resource.id === id);
  if (index !== -1) {
    resources[index] = { ...resources[index], ...updates };
    localStorage.setItem('educational_resources', JSON.stringify(resources));
    return resources[index];
  }
  return null;
};

export const deleteResource = (id) => {
  resources = resources.filter(resource => resource.id !== id);
  localStorage.setItem('educational_resources', JSON.stringify(resources));
};

export const addReview = (resourceId, review) => {
  const resource = resources.find(r => r.id === resourceId);
  if (resource) {
    const newReview = {
      ...review,
      date: new Date().toISOString().split('T')[0]
    };
    resource.reviews.push(newReview);
    
    // Update average rating
    const totalRating = resource.reviews.reduce((sum, r) => sum + r.rating, 0);
    resource.rating = totalRating / resource.reviews.length;
    
    localStorage.setItem('educational_resources', JSON.stringify(resources));
    return resource;
  }
  return null;
};

export const getCategories = () => {
  return categories;
};

export const addCategory = (category) => {
  if (!categories.includes(category)) {
    categories.push(category);
  }
  return categories;
};