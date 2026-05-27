import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, AlertCircle, Loader2, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import authImg from '../assets/auth.png';

const API = 'http://localhost:3001/api';

const AuthPage = ({ setUserData }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Forgot password state
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMsg, setForgotMsg] = useState('');
  const [forgotError, setForgotError] = useState('');

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Female');
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotMsg('');
    setForgotLoading(true);
    try {
      const res = await fetch(`${API}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setForgotMsg(data.message);
    } catch (err) {
      setForgotError(err.message);
    } finally {
      setForgotLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isLogin ? `${API}/auth/login` : `${API}/auth/register`;
      const body = isLogin
        ? { email, password }
        : { name, email, password, age: age ? parseInt(age) : null, gender };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      // Store token in localStorage for session persistence
      localStorage.setItem('skinzy_token', data.token);
      localStorage.setItem('skinzy_user', JSON.stringify(data.user));

      // Restore any saved data (login only)
      const saved = data.savedData || {};
      const localMode = localStorage.getItem("skinzy_mode");

      setUserData(prev => ({
        ...prev,
        userId: data.user.id,
        token: data.token,
        user: data.user,
        ...(saved.quizResults  ? { quizResults: saved.quizResults }   : {}),
        ...(saved.imageAnalysis ? { imageAnalysis: saved.imageAnalysis } : {}),
        ...(saved.routine      ? { routine: saved.routine }            : {}),
        ...(localMode || saved.mode ? { mode: localMode || saved.mode } : {}),
        ...(saved.budget       ? { budget: saved.budget }              : {}),
      }));

      // If returning user with saved data → go to dashboard; else start quiz
      if (isLogin && (saved.routine || localMode === 'dermatologist')) {
        if (localMode === 'dermatologist' || saved.mode === 'dermatologist') {
          navigate('/dermatologist/dashboard', { replace: true });
        } else {
          navigate('/dashboard');
        }
      } else {
        navigate('/quiz-intro');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 14px 14px 44px',
    borderRadius: '12px',
    border: '1.5px solid #e0ddd6',
    fontSize: '0.97rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
  };

  const iconStyle = {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#8E9B8E',
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-cream)' }}>
      {/* Left image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{ flex: 1.2, position: 'relative', overflow: 'hidden', display: window.innerWidth < 768 ? 'none' : 'block' }}
      >
        <img src={authImg} alt="Skincare" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.15)' }} />
        <div style={{ position: 'absolute', bottom: '60px', left: '60px', color: 'white' }}>
          <h2 style={{ fontSize: '3rem', color: 'white', marginBottom: '10px' }}>Join Skinzy</h2>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Start your journey to radiantly healthy skin.</p>
        </div>
      </motion.div>

      {/* Right form */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 8%', overflowY: 'auto' }}
      >
        <div style={{ marginBottom: '36px' }}>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>
            {isLogin ? 'Welcome Back 👋' : 'Create Account ✨'}
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            {isLogin ? 'Login to access your skin dashboard.' : 'Tell us a bit about yourself to get started.'}
          </p>
        </div>

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fee', border: '1px solid #fcc', borderRadius: '12px', padding: '12px 16px', marginBottom: '20px', color: '#c33' }}>
            <AlertCircle size={18} />
            <span style={{ fontSize: '0.9rem' }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {!isLogin && (
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={17} style={iconStyle} />
                <input type="text" placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required style={inputStyle} />
              </div>
            </div>
          )}

          <div>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={17} style={iconStyle} />
              <input type="email" placeholder="hello@skinzy.ai" value={email} onChange={e => setEmail(e.target.value)} required style={inputStyle} />
            </div>
          </div>

          {!isLogin && (
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>Age</label>
                <input type="number" placeholder="25" value={age} onChange={e => setAge(e.target.value)} min="10" max="100"
                  style={{ ...inputStyle, paddingLeft: '14px' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>Gender</label>
                <select value={gender} onChange={e => setGender(e.target.value)}
                  style={{ ...inputStyle, paddingLeft: '14px', appearance: 'auto' }}>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          )}

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Password</label>
              {isLogin && (
                <span
                  onClick={() => { setForgotMode(f => !f); setForgotMsg(''); setForgotError(''); }}
                  style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', opacity: 0.85 }}
                >
                  {forgotMode ? 'Back to Login' : 'Forgot Password?'}
                </span>
              )}
            </div>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Lock size={17} style={iconStyle} />
              <input type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} style={{ ...inputStyle, paddingRight: '40px' }} />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '14px', background: 'none', border: 'none', color: '#8E9B8E', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* ── Forgot Password inline panel ── */}
          {isLogin && forgotMode && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                background: '#F3EFFF',
                border: '1.5px solid #D4C8FF',
                borderRadius: '12px',
                padding: '18px 16px',
              }}
            >
              <p style={{ fontWeight: 700, fontSize: '0.88rem', color: '#7C4DFF', marginBottom: '12px' }}>🔐 Reset your password</p>

              {forgotMsg ? (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#2A4D37' }}>
                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{forgotMsg}</span>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} style={{ display: 'flex', gap: '8px' }}>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <Mail size={15} style={{ ...iconStyle, left: '11px' }} />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                      required
                      style={{ ...inputStyle, padding: '11px 11px 11px 36px', fontSize: '0.88rem' }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    style={{
                      padding: '11px 18px',
                      background: forgotLoading ? '#aaa' : '#7C4DFF',
                      color: 'white',
                      borderRadius: '10px',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      cursor: forgotLoading ? 'not-allowed' : 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'flex', alignItems: 'center', gap: '6px',
                    }}
                  >
                    {forgotLoading ? <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> : null}
                    {forgotLoading ? 'Sending…' : 'Send Link'}
                  </button>
                </form>
              )}

              {forgotError && (
                <p style={{ fontSize: '0.8rem', color: '#c33', marginTop: '8px' }}>{forgotError}</p>
              )}
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            style={{
              padding: '16px',
              background: loading ? '#aaa' : 'var(--primary)',
              color: 'white',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '1rem',
              marginTop: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : 'var(--shadow-primary)',
            }}
          >
            {loading
              ? <><Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> Please wait…</>
              : (isLogin ? 'Login to Dashboard' : 'Create My Account')
            }
          </motion.button>

          <div style={{ textAlign: 'center', marginTop: '4px' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span
                onClick={() => { setIsLogin(!isLogin); setError(''); }}
                style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}
              >
                {isLogin ? 'Sign Up' : 'Log In'}
              </span>
            </p>
          </div>
        </form>
      </motion.div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default AuthPage;
