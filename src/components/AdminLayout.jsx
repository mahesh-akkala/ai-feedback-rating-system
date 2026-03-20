import React from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    // If a student somehow gets here, we can bounce them. But assume routes handle it, or just display a basic title.
    const titleText = user?.role === 'admin' ? 'Administrator' : 'Faculty Member';

    return (
        <div className="admin-layout fade-in">
            <aside className="admin-sidebar">
                <div className="admin-sidebar-header">
                    <h2 style={{ fontSize: '1.25rem', color: 'var(--accent-primary)', margin: 0, fontWeight: 700, letterSpacing: '-0.5px' }}>
                        Nexus<span style={{color: 'var(--text-primary)'}}>.Portal</span>
                    </h2>
                </div>
                <nav className="admin-sidebar-nav">
                    <span style={{ padding: '0 24px', fontSize: '0.75rem', textTransform: 'uppercase', color: '#94a3b8', fontWeight: 600, marginBottom: '8px', letterSpacing: '0.5px' }}>Menu</span>
                    
                    <Link to="/admin/dashboard" className={`admin-nav-item ${location.pathname.includes('/admin/dashboard') ? 'active' : ''}`}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
                        Dashboard Overview
                    </Link>
                    <Link to="/admin/subjects" className={`admin-nav-item ${location.pathname.includes('/admin/subjects') ? 'active' : ''}`}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>
                        Deploy Subjects
                    </Link>
                </nav>
            </aside>
            <main className="admin-main">
                <header className="admin-topbar">
                    <h3 style={{ fontSize: '1.05rem', margin: 0, fontWeight: 500, color: '#334155' }}>Staff Portal</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                            {user?.name || titleText}
                        </span>
                        <button onClick={handleLogout} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>Sign Out</button>
                    </div>
                </header>
                <div className="admin-content-area">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
