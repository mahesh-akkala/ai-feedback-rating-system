import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const LoginPage = () => {
  const [role, setRole] = useState('student');
  const [identifier, setIdentifier] = useState(''); // Handles either username or email
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { identifier, password, role });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));

      if (response.data.role === 'admin' || response.data.role === 'faculty') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/branch');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials or role.');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = (e) => {
      setRole(e.target.value);
      setIdentifier('');
      setPassword('');
      setError('');
  };

  return (
    <div className="container fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 80px)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px', marginTop: '-10vh' }}>
        <div className="text-center mb-6">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Welcome back</h2>
            <p className="text-muted" style={{ fontSize: '0.95rem' }}>Enter your details to sign in.</p>
        </div>
        
        {error && (
          <div style={{ background: '#fef2f2', color: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #fecaca', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>
        )}
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          <div className="form-group" style={{ marginBottom: 0 }}>
             <label>Login As</label>
             <select value={role} onChange={handleRoleChange} className="clean-input cursor-pointer" style={{ cursor: 'pointer' }}>
                <option value="student">Student</option>
                <option value="faculty">Faculty / Admin</option>
             </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>{role === 'student' ? 'Username' : 'Email Address'}</label>
            <input
              type={role === 'student' ? "text" : "email"}
              className="clean-input"
              placeholder={role === 'student' ? "student_123" : "faculty@university.edu"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Password</label>
            <input
              type="password"
              className="clean-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading} style={{ marginTop: '8px', padding: '12px' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        
        <p className="text-center text-muted" style={{ marginTop: '24px', fontSize: '0.9rem' }}>
            Don't have an account? <Link to="/register" style={{ fontWeight: 500 }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
