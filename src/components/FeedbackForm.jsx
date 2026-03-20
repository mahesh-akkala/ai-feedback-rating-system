import React, { useState } from 'react';
import api from '../services/api';

const FeedbackForm = ({ courses }) => {
  const [courseId, setCourseId] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    
    if (!courseId) {
      setError('Subject selection required.');
      return;
    }
    
    setLoading(true);
    try {
      await api.post('/feedback/submit-feedback', {
        course: courseId,
        rating: Number(rating),
        comment
      });
      setMessage('Data packet submitted successfully.');
      setCourseId('');
      setRating(5);
      setComment('');
    } catch (err) {
      setError(err.response?.data?.message || 'Transmission failed.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '30px' }}>
      <h3 className="text-gradient" style={{ marginBottom: '20px', fontSize: '1.8rem' }}>Course Feedback</h3>
      
      {message && <div style={{ background: 'rgba(204, 255, 0, 0.1)', color: 'var(--accent-primary)', padding: '12px', borderRadius: '8px', marginBottom: '1rem', border: '1px solid rgba(204, 255, 0, 0.2)' }}>{message}</div>}
      {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '12px', borderRadius: '8px', marginBottom: '1rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>{error}</div>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Target Subject</label>
          <select className="neon-input" value={courseId} onChange={(e) => setCourseId(e.target.value)} required>
            <option value="">&mdash; Choose Subject &mdash;</option>
            {courses && courses.map(course => (
              <option key={course._id} value={course._id}>
                {course.courseName}
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Evaluation Score (1-5)</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <input 
                type="range" 
                min="1" 
                max="5" 
                value={rating} 
                onChange={(e) => setRating(e.target.value)} 
                required 
                style={{ flex: 1, accentColor: 'var(--accent-primary)' }}
              />
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-primary)', width: '30px', textAlign: 'center' }}>{rating}</span>
          </div>
        </div>
        
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Qualitative Analysis</label>
          <textarea 
            className="neon-input"
            rows="4" 
            placeholder="Initialize review protocol..."
            value={comment} 
            onChange={(e) => setComment(e.target.value)} 
            required
            style={{ resize: 'vertical' }}
          ></textarea>
        </div>
        
        <button type="submit" className="btn-neon" disabled={loading} style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
          {loading ? 'Transmitting...' : 'Upload Review'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
