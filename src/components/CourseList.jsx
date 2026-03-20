import React from 'react';

const CourseList = ({ courses }) => {
  return (
    <div className="glass-panel" style={{ padding: '30px' }}>
      <h3 className="text-gradient" style={{ marginBottom: '20px', fontSize: '1.8rem' }}>Subject Catalog</h3>
      {!courses || courses.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>No subjects allocated for this branch.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {courses.map(course => (
             <div key={course._id} style={{ 
                 padding: '20px', 
                 border: '1px solid var(--surface-border)', 
                 borderRadius: '12px', 
                 background: 'rgba(204, 255, 0, 0.02)',
                 transition: 'all 0.3s ease'
             }} 
             onMouseOver={e => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
             onMouseOut={e => e.currentTarget.style.borderColor = 'var(--surface-border)'}
             >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <strong style={{ fontSize: '1.3rem', color: '#fff', letterSpacing: '-0.5px' }}>{course.courseName}</strong>
                <span style={{ 
                    background: 'rgba(112, 0, 255, 0.2)', 
                    color: 'var(--accent-secondary)', 
                    padding: '4px 8px', 
                    borderRadius: '4px', 
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                }}>{course.semester}</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, display: 'flex', justifyContent: 'space-between' }}>
                <span>Faculty</span> 
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{course.faculty?.name || 'Assigned Pending'}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;
