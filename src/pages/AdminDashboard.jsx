import React, { useState } from 'react';
import SentimentChart from '../charts/SentimentChart';
import RatingChart from '../charts/RatingChart';
import FeedbackTrendChart from '../charts/FeedbackTrendChart';
import api from '../services/api';

const AdminDashboard = () => {
  const [courseName, setCourseName] = useState('');
  const [semester, setSemester] = useState('');
  const [branch, setBranch] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const branches = ['CSE', 'ECE', 'MECH', 'CIVIL', 'IT'];

  const handleAddCourse = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const userStr = localStorage.getItem('user');
      const user = userStr ? JSON.parse(userStr) : null;
      
      const facultyId = user?._id;

      await api.post('/courses', {
        courseName,
        semester,
        branch,
        faculty: facultyId
      });
      
      setMessage(`Subject ${courseName} successfully registered in ${branch}.`);
      setCourseName('');
      setSemester('');
      setBranch('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register subject.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="dashboard-header">
        <div>
          <h2 className="text-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>Command Center</h2>
          <p style={{ color: 'var(--text-secondary)' }}>System analytics and administrative controls.</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 2fr', gap: '30px', alignItems: 'start' }}>
        
        {/* Add Course Form */}
        <div className="glass-panel" style={{ padding: '30px' }}>
            <h3 className="text-gradient" style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Deploy Subject</h3>
            {message && <div style={{ background: 'rgba(204, 255, 0, 0.1)', color: 'var(--accent-primary)', padding: '12px', borderRadius: '8px', marginBottom: '1rem', border: '1px solid rgba(204, 255, 0, 0.2)', fontSize: '0.9rem' }}>{message}</div>}
            {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '12px', borderRadius: '8px', marginBottom: '1rem', border: '1px solid rgba(239, 68, 68, 0.2)', fontSize: '0.9rem' }}>{error}</div>}
            
            <form onSubmit={handleAddCourse} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Subject Nomenclature</label>
                <input 
                  type="text" 
                  className="neon-input"
                  placeholder="e.g. Adv. Data Structures"
                  value={courseName} 
                  onChange={(e) => setCourseName(e.target.value)} 
                  required 
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>System Node (Branch)</label>
                <select className="neon-input" value={branch} onChange={(e) => setBranch(e.target.value)} required>
                  <option value="">&mdash; Assign Branch &mdash;</option>
                  {branches.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Temporal Scope (Semester)</label>
                <input 
                  type="text" 
                  className="neon-input"
                  placeholder="e.g. Fall 2026"
                  value={semester} 
                  onChange={(e) => setSemester(e.target.value)} 
                  required 
                />
              </div>
              <button type="submit" className="btn-neon" disabled={loading} style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                 {loading ? 'Deploying...' : 'Initialize Subject'}
              </button>
            </form>
        </div>

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <SentimentChart />
            </div>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <RatingChart />
            </div>
            <div className="glass-panel" style={{ padding: '20px', gridColumn: '1 / -1' }}>
              <FeedbackTrendChart />
            </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
