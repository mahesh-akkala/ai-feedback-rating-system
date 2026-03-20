import React, { useState } from 'react';
import api from '../services/api';

const AdminManageSubjects = () => {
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
      
      setMessage(`Subject "${courseName}" successfully added to ${branch}.`);
      setCourseName('');
      setSemester('');
      setBranch('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add subject.');
    } finally {
      setLoading(false);
    }
  };

  return (
        <div className="fade-in">
            <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Manage Subjects</h2>
            <p className="text-muted" style={{ marginBottom: '32px' }}>Add new curriculum subjects to the database and assign branches.</p>
            
            <div className="card" style={{ maxWidth: '600px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Create New Subject</h3>
                
                {message && <div style={{ background: '#ecfdf5', color: 'var(--success)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #d1fae5', fontSize: '0.9rem' }}>{message}</div>}
                {error && <div style={{ background: '#fef2f2', color: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #fecaca', fontSize: '0.9rem' }}>{error}</div>}
                
                <form onSubmit={handleAddCourse} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Subject Name</label>
                        <input 
                            type="text" 
                            className="clean-input"
                            placeholder="e.g. Data Structures & Algorithms"
                            value={courseName} 
                            onChange={(e) => setCourseName(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Branch Assignment</label>
                        <select className="clean-input" style={{ cursor: 'pointer' }} value={branch} onChange={(e) => setBranch(e.target.value)} required>
                            <option value="">&mdash; Select Branch &mdash;</option>
                            {branches.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>
                    
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Semester</label>
                        <input 
                            type="text" 
                            className="clean-input"
                            placeholder="e.g. Fall 2026"
                            value={semester} 
                            onChange={(e) => setSemester(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <button type="submit" className="btn-primary" disabled={loading} style={{ alignSelf: 'flex-start', marginTop: '8px', padding: '10px 24px' }}>
                        {loading ? 'Creating...' : 'Add Subject'}
                    </button>
                </form>
            </div>
        </div>
  );
};

export default AdminManageSubjects;
