import React from 'react';

const CourseList = ({ courses }) => {
  return (
    <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <h3 className="gradient-text" style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Available Courses</h3>
      {!courses || courses.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No courses available right now.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {courses.map(course => (
             <div key={course._id} className="course-card glass-panel" style={{ padding: '1.5rem', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '12px', background: 'rgba(15, 23, 42, 0.5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <strong style={{ fontSize: '1.2rem', color: '#fff' }}>{course.courseName}</strong>
                <span className="course-badge">{course.semester}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                Faculty: <span style={{ color: '#e2e8f0' }}>{course.faculty?.name || 'Unknown'}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;
