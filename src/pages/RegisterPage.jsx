import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const RegisterPage = () => {
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    // Construct payload based on role
    const payload = { password, role };
    if (role === 'student') {
        payload.username = username;
    } else {
        payload.email = email;
        payload.name = name;
    }

    try {
      const response = await api.post('/auth/register', payload);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
      
      if (response.data.role === 'admin' || response.data.role === 'faculty') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/branch');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  // Reset fields when role changes so we don't submit invalid states
  const handleRoleChange = (e) => {
      setRole(e.target.value);
      setName('');
      setEmail('');
      setUsername('');
      setPassword('');
      setError('');
  };

  return (
    <div className="container fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 80px)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px', marginTop: '-5vh' }}>
        <div className="text-center mb-6">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Create an account</h2>
            <p className="text-muted" style={{ fontSize: '0.95rem' }}>Select your role to begin</p>
        </div>
        
        {error && (
          <div style={{ background: '#fef2f2', color: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #fecaca', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>
        )}
        
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
             <label>Account Type</label>
             <select value={role} onChange={handleRoleChange} className="clean-input cursor-pointer" style={{ cursor: 'pointer' }}>
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="admin">Administrator</option>
             </select>
          </div>

          {role === 'student' ? (
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Anonymous Username</label>
                <input 
                  type="text" 
                  className="clean-input"
                  placeholder="student_123" 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                  required 
                />
              </div>
          ) : (
              <>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Full Legal Name</label>
                    <input 
                      type="text" 
                      className="clean-input"
                      placeholder="Dr. Jane Doe" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>University Email</label>
                    <input 
                      type="email" 
                      className="clean-input"
                      placeholder="faculty@university.edu" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      required 
                    />
                  </div>
              </>
          )}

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
             {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-muted" style={{ marginTop: '24px', fontSize: '0.9rem' }}>
            Already have an account? <Link to="/login" style={{ fontWeight: 500 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
