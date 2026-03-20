import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const FeedbackModal = ({ course, onClose }) => {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/feedback/submit-feedback', {
                course: course._id,
                rating: Number(rating),
                comment
            });
            setSuccess('Feedback submitted successfully!');
            setTimeout(() => {
                onClose(); // Auto close after success
            }, 1500);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit feedback.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Feedback: {course.courseName}</h3>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>&times;</button>
                </div>

                {success && <div style={{ background: '#ecfdf5', color: 'var(--success)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #d1fae5', textAlign: 'center' }}>{success}</div>}
                {error && <div style={{ background: '#fef2f2', color: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #fecaca', textAlign: 'center' }}>{error}</div>}
                
                {!success && (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Rating (1-5)</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <input 
                                    type="range" 
                                    min="1" max="5" 
                                    value={rating} 
                                    onChange={(e) => setRating(e.target.value)} 
                                    style={{ flex: 1, accentColor: 'var(--accent-primary)' }}
                                />
                                <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--accent-primary)', width: '20px', textAlign: 'center' }}>{rating}</span>
                            </div>
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Feedback & Comments</label>
                            <textarea 
                                className="clean-input"
                                rows="4" 
                                placeholder="What did you think about this subject and faculty?"
                                value={comment} 
                                onChange={(e) => setComment(e.target.value)} 
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn-primary w-full" disabled={loading} style={{ marginTop: '8px' }}>
                            {loading ? 'Submitting...' : 'Submit Evaluation'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

const StudentSubjectsList = () => {
    const navigate = useNavigate();
    const branch = localStorage.getItem('selectedBranch');
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCourse, setSelectedCourse] = useState(null);

    useEffect(() => {
        if (!branch) {
            navigate('/student/branch');
            return;
        }

        const fetchCourses = async () => {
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
    }, [branch, navigate]);

    return (
        <div className="container fade-in" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Your Subjects</h2>
                    <p className="text-muted" style={{ fontSize: '1.05rem', margin: 0 }}>
                        Showing curriculum for <strong style={{color: 'var(--text-primary)'}}>{branch}</strong>.
                    </p>
                </div>
                <button onClick={() => navigate('/student/branch')} className="btn-secondary">Change Branch</button>
            </div>

            {loading ? (
                <div className="text-center" style={{ padding: '60px 20px', color: 'var(--text-secondary)' }}>Loading subjects...</div>
            ) : courses.length === 0 ? (
                <div className="card text-center" style={{ padding: '60px 20px' }}>
                    <h3 style={{ marginBottom: '8px' }}>No Subjects Found</h3>
                    <p className="text-muted">There are no subjects assigned to the {branch} branch yet.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {courses.map(course => (
                        <div key={course._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{course.courseName}</h3>
                                <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                        {course.faculty?.name || 'Pending'}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                        {course.semester}
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setSelectedCourse(course)} className="btn-primary" style={{ padding: '8px 20px' }}>
                                Evaluate
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {selectedCourse && (
                <FeedbackModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
            )}
        </div>
    );
};

export default StudentSubjectsList;
