import React from 'react';
import SentimentChart from '../charts/SentimentChart';
import RatingChart from '../charts/RatingChart';
import FeedbackTrendChart from '../charts/FeedbackTrendChart';

const AdminOverview = () => {
    return (
        <div className="fade-in">
            <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Dashboard Overview</h2>
            <p className="text-muted" style={{ marginBottom: '32px' }}>Welcome back. Here is the latest performance and feedback analytics.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="card">
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '24px', fontWeight: 600, color: 'var(--text-secondary)' }}>Sentiment Distribution</h3>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <SentimentChart />
                    </div>
                </div>
                <div className="card">
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '24px', fontWeight: 600, color: 'var(--text-secondary)' }}>Rating Analysis</h3>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <RatingChart />
                    </div>
                </div>
                <div className="card" style={{ gridColumn: '1 / -1' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '24px', fontWeight: 600, color: 'var(--text-secondary)' }}>Feedback Trends Over Time</h3>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <FeedbackTrendChart />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminOverview;
