import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav style={{ 
            height: '80px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '0 48px', background: '#ffffff',
            borderBottom: '1px solid var(--surface-border)'
        }}>
            <h1 style={{ margin: 0, fontSize: '1.25rem', cursor: 'pointer', fontWeight: 700, letterSpacing: '-0.5px' }} onClick={() => navigate('/')}>
                Nexus<span style={{color: 'var(--accent-primary)'}}>.edu</span>
            </h1>
            <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center' }}>
                {!user ? (
                    <>
                        <li><Link to="/login" style={{ color: 'var(--text-secondary)', fontWeight: 500, transition: 'color 0.2s', textDecoration: 'none' }}>Sign In</Link></li>
                        <li><Link to="/register" className="btn-primary" style={{ textDecoration: 'none', padding: '8px 16px' }}>Get Started</Link></li>
                    </>
                ) : (
                    <>
                        <li><Link to={user.role === 'admin' ? '/admin/dashboard' : '/student/branch'} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link></li>
                        <li><button onClick={handleLogout} className="btn-secondary" style={{ padding: '8px 16px' }}>Sign Out</button></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
