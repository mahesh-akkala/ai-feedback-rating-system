import React from 'react';
import { useNavigate } from 'react-router-dom';

const StudentBranchSetup = () => {
    const navigate = useNavigate();
    const branches = [
        { id: 'CSE', name: 'Computer Science & Engineering', icon: '💻' },
        { id: 'ECE', name: 'Electronics & Communication', icon: '⚡' },
        { id: 'MECH', name: 'Mechanical Engineering', icon: '⚙️' },
        { id: 'CIVIL', name: 'Civil Engineering', icon: '🏗️' },
        { id: 'IT', name: 'Information Technology', icon: '🌐' }
    ];

    const handleSelect = (branchId) => {
        localStorage.setItem('selectedBranch', branchId);
        navigate('/student/subjects');
    };

    return (
        <div className="container fade-in" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
            <div className="text-center mb-8">
                <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>Welcome! Select your branch.</h2>
                <p className="text-muted" style={{ fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
                    To see your personalized subjects and provide feedback, please indicate your current engineering branch.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
                {branches.map(branch => (
                    <div 
                        key={branch.id} 
                        className="card interactive" 
                        onClick={() => handleSelect(branch.id)}
                        style={{ textAlign: 'center', padding: '32px 24px' }}
                    >
                        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{branch.icon}</div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{branch.id}</h3>
                        <p className="text-muted" style={{ fontSize: '0.9rem', margin: 0 }}>{branch.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentBranchSetup;
