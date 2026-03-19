import React, { useState } from 'react';
import api from '../services/api';

const FeedbackForm = ({ courses }) => {
  const [courseId, setCourseId] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    
    if (!courseId) {
      setError('Please select a course.');
      return;
    }
    
    try {
      await api.post('/feedback/submit-feedback', {
        course: courseId,
        rating: Number(rating),
        comment
      });
      setMessage('Feedback submitted successfully!');
      setCourseId('');
      setRating(5);
      setComment('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit feedback.');
    }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.2s', maxWidth: '600px', margin: '0 auto' }}>
      <h3 className="gradient-text" style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Submit Real-Time Feedback</h3>
      
      {message && <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', padding: '12px', borderRadius: '8px', marginBottom: '1rem', border: '1px solid rgba(16, 185, 129, 0.3)' }}>{message}</div>}
      {error && <div style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#f87171', padding: '12px', borderRadius: '8px', marginBottom: '1rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>{error}</div>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        <div>
          <label>Course Select</label>
          <select value={courseId} onChange={(e) => setCourseId(e.target.value)} required>
            <option value="">-- Choose Course --</option>
            {courses && courses.map(course => (
              <option key={course._id} value={course._id}>
                {course.courseName}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label>Rating (1-5)</label>
          <input 
            type="number" 
            min="1" 
            max="5" 
            value={rating} 
            onChange={(e) => setRating(e.target.value)} 
            required 
            style={{ width: '100px' }}
          />
        </div>
        
        <div>
          <label>Your Feedback</label>
          <textarea 
            rows="4" 
            placeholder="Share your thoughts about this course..."
            value={comment} 
            onChange={(e) => setComment(e.target.value)} 
            required
            style={{ resize: 'vertical' }}
          ></textarea>
        </div>
        
        <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>
          Publish Feedback
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
