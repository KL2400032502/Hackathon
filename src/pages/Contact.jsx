import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      category: 'general'
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
        {/* Contact Form */}
        <div>
          <h1 style={{ marginBottom: '30px' }}>Contact Us</h1>
          <div className="card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="general">General Inquiry</option>
                  <option value="technical">Technical Support</option>
                  <option value="content">Content Suggestion</option>
                  <option value="partnership">Partnership</option>
                  <option value="feedback">Feedback</option>
                </select>
              </div>

              <div className="form-group">
                <label>Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Enter your message"
                  rows="6"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h2 style={{ marginBottom: '30px' }}>Get in Touch</h2>
          
          <div className="card" style={{ marginBottom: '20px' }}>
            <h3>📧 Email Us</h3>
            <p>support@edulibrary.com</p>
            <p>info@edulibrary.com</p>
          </div>

          <div className="card" style={{ marginBottom: '20px' }}>
            <h3>📞 Call Us</h3>
            <p>Main Office: +1 (555) 123-4567</p>
            <p>Support: +1 (555) 123-4568</p>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>Mon-Fri: 9:00 AM - 6:00 PM EST</p>
          </div>

          <div className="card" style={{ marginBottom: '20px' }}>
            <h3>🏢 Visit Us</h3>
            <p>123 Education Street</p>
            <p>Knowledge City, KC 12345</p>
            <p>United States</p>
          </div>

          <div className="card">
            <h3>💬 Quick Help</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button className="btn btn-secondary">📚 Resource Requests</button>
              <button className="btn btn-secondary">🔧 Technical Support</button>
              <button className="btn btn-secondary">🤝 Partnership Inquiries</button>
              <button className="btn btn-secondary">💡 Feedback & Suggestions</button>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="card" style={{ marginTop: '20px' }}>
            <h3>❓ Frequently Asked Questions</h3>
            <div style={{ marginTop: '15px' }}>
              <details style={{ marginBottom: '10px' }}>
                <summary>How do I download resources?</summary>
                <p>Simply click the download button on any resource page. Some resources may require free registration.</p>
              </details>
              <details style={{ marginBottom: '10px' }}>
                <summary>Is EduLibrary completely free?</summary>
                <p>Yes! All resources on EduLibrary are completely free to access and download.</p>
              </details>
              <details style={{ marginBottom: '10px' }}>
                <summary>Can I contribute my own resources?</summary>
                <p>Absolutely! We welcome contributions from educators and researchers. Contact us for more information.</p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;