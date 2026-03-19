import React, { useState, useEffect } from 'react';
import api from '../services/api';
import CourseList from '../components/CourseList';
import FeedbackForm from '../components/FeedbackForm';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get('/courses');
        setCourses(response.data);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="dashboard student-dashboard animate-fade-in">
      <div className="dashboard-header">
        <h2 className="gradient-text">Student Dashboard</h2>
        <p>Welcome to the student panel. Here you can view and review courses in real-time.</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}><p>Loading courses...</p></div>
      ) : (
        <div className="dashboard-content" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem', marginTop: '2rem', alignItems: 'start' }}>
          <CourseList courses={courses} />
          <FeedbackForm courses={courses} />
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
