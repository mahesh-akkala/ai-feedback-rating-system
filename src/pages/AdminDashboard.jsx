import React from 'react';
import SentimentChart from '../charts/SentimentChart';
import RatingChart from '../charts/RatingChart';
import FeedbackTrendChart from '../charts/FeedbackTrendChart';

const AdminDashboard = () => {
  return (
    <div className="dashboard admin-dashboard animate-fade-in" style={{ padding: '0', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="dashboard-header">
        <h2 className="gradient-text" style={{ fontSize: '2.5rem' }}>Admin Control Center</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Monitor live analytics, feedback trends, and visualize key performance metrics.
        </p>
      </div>
      
      <div className="charts-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '2.5rem',
        alignItems: 'stretch'
      }}>
        <div className="glass-panel" style={{ display: 'flex', justifyContent: 'center' }}>
          <SentimentChart />
        </div>
        <div className="glass-panel" style={{ display: 'flex', justifyContent: 'center' }}>
          <RatingChart />
        </div>
        <div className="glass-panel" style={{ display: 'flex', justifyContent: 'center', gridColumn: '1 / -1' }}>
          <FeedbackTrendChart />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
