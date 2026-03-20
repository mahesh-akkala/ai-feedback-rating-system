import React, { useState, useEffect } from 'react';
import api from '../services/api';
import CourseList from '../components/CourseList';
import FeedbackForm from '../components/FeedbackForm';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [branch, setBranch] = useState('');

  const branches = ['CSE', 'ECE', 'MECH', 'CIVIL', 'IT'];

  useEffect(() => {
    if (!branch) {
      setCourses([]);
      return;
    }

    const fetchCourses = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/courses?branch=${branch}`);
        setCourses(response.data);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [branch]);

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div className="dashboard-header">
        <div>
          <h2 className="text-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>Student Console</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Select your branch to view designated subjects and faculty.</p>
        </div>
        <div>
           <select 
             className="neon-input" 
             value={branch} 
             onChange={(e) => setBranch(e.target.value)}
             style={{ width: '220px', cursor: 'pointer' }}
           >
             <option value="">&mdash; Select Branch &mdash;</option>
             {branches.map(b => <option key={b} value={b}>{b} Engineering</option>)}
           </select>
        </div>
      </div>

      {!branch ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px', marginTop: '20px' }}>
           <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500, letterSpacing: '1px' }}>Awaiting Branch Specification...</h3>
        </div>
      ) : loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}><p>Synchronizing Data...</p></div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '2rem', alignItems: 'start' }}>
          <CourseList courses={courses} />
          <FeedbackForm courses={courses} />
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
