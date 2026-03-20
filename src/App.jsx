import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

import AdminLayout from './components/AdminLayout';
import AdminOverview from './pages/AdminOverview';
import AdminManageSubjects from './pages/AdminManageSubjects';

import StudentBranchSetup from './pages/StudentBranchSetup';
import StudentSubjectsList from './pages/StudentSubjectsList';

import './App.css';

const Home = () => (
  <div className="container fade-in" style={{ textAlign: 'center', paddingTop: '120px' }}>
    <div style={{ display: 'inline-block', padding: '6px 12px', background: '#eff6ff', color: 'var(--accent-primary)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '24px' }}>
        Next-Generation Platform
    </div>
    <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
      Academic Feedback,<br/><span style={{ color: 'var(--accent-primary)' }}>Simplified.</span>
    </h1>
    <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '500px', margin: '0 auto 40px auto' }}>
      A clean, structured platform for students to evaluate their courses and for administrators to gain actionable insights.
    </p>
    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
      <Link to="/register" className="btn-primary">Create Account</Link>
      <Link to="/login" className="btn-secondary">Sign In</Link>
    </div>
  </div>
);

const MainLayout = ({ children }) => (
    <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
            {children}
        </main>
    </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
        <Route path="/register" element={<MainLayout><RegisterPage /></MainLayout>} />
        
        <Route path="/student/branch" element={<MainLayout><StudentBranchSetup /></MainLayout>} />
        <Route path="/student/subjects" element={<MainLayout><StudentSubjectsList /></MainLayout>} />
        
        <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminOverview />} />
            <Route path="subjects" element={<AdminManageSubjects />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
