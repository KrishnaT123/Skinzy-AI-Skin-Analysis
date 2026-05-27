import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { Lock, AlertCircle, Loader2, CheckCircle2, Eye, EyeOff } from 'lucide-react';

const API = 'http://localhost:3001/api';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Redirect to auth if no token in URL
  useEffect(() => {
    if (!token) navigate('/auth');
  }, [token, navigate]);

  /* ── Shared styles (identical to AuthPage) ── */
  const inputStyle = {
    width: '100%',
    padding: '14px 44px 14px 44px',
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/reset-password/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');

      setSuccess(true);
      // Auto-redirect to login after 3 seconds
      setTimeout(() => navigate('/auth'), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-cream)' }}>
      {/* Left panel — same gradient used in auth */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          flex: 1.2,
          background: 'linear-gradient(160deg, #2A4D37 0%, #1B3224 100%)',
          display: window.innerWidth < 768 ? 'none' : 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
        }}
      >
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '4rem', marginBottom: '24px' }}>🔐</div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'white', marginBottom: '14px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Set New Password
          </h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.8, maxWidth: '320px', lineHeight: 1.6 }}>
            Choose a strong password to keep your Skinzy account secure.
          </p>
          {/* Security tips */}
          <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' }}>
            {[
              '✅ At least 6 characters',
              '✅ Mix letters & numbers',
              '✅ Avoid common passwords',
            ].map(tip => (
              <div key={tip} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', padding: '10px 16px' }}>
                <span style={{ fontSize: '0.88rem', opacity: 0.9 }}>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right form panel */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 8%',
          overflowY: 'auto',
        }}
      >
        {success ? (
          // ── Success state ──
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              background: '#EAF2E3', border: '2px solid #C8DFC0',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px auto',
            }}>
              <CheckCircle2 size={38} color="#2A4D37" strokeWidth={2.5} />
            </div>
            <h1 style={{ fontSize: '2rem', marginBottom: '12px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Password Updated! 🎉
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>
              Your password has been reset successfully.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Redirecting to login in a moment…
            </p>
            <button
              onClick={() => navigate('/auth')}
              style={{
                marginTop: '28px',
                padding: '13px 36px',
                background: 'var(--primary)',
                color: 'white',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-primary)',
              }}
            >
              Go to Login
            </button>
          </motion.div>
        ) : (
          // ── Form state ──
          <>
            <div style={{ marginBottom: '36px' }}>
              <h1 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>New Password 🔑</h1>
              <p style={{ color: 'var(--text-muted)' }}>Enter and confirm your new password below.</p>
            </div>

            {/* Error alert */}
            {error && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: '#fee', border: '1px solid #fcc',
                borderRadius: '12px', padding: '12px 16px', marginBottom: '20px', color: '#c33',
              }}>
                <AlertCircle size={18} />
                <span style={{ fontSize: '0.9rem' }}>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* New Password */}
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>
                  New Password
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={17} style={iconStyle} />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={6}
                    style={inputStyle}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(s => !s)}
                    style={{
                      position: 'absolute', right: '14px', top: '50%',
                      transform: 'translateY(-50%)', color: '#8E9B8E', cursor: 'pointer',
                    }}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {/* Strength indicator */}
                {password.length > 0 && (
                  <div style={{ marginTop: '8px', display: 'flex', gap: '4px' }}>
                    {[1, 2, 3, 4].map(i => {
                      const strength = password.length >= 10 ? 4 : password.length >= 8 ? 3 : password.length >= 6 ? 2 : 1;
                      const colors = ['#E11D48', '#F59E0B', '#3B82F6', '#16A34A'];
                      return (
                        <div key={i} style={{
                          flex: 1, height: '4px', borderRadius: '99px',
                          background: i <= strength ? colors[strength - 1] : '#E0DDD6',
                          transition: 'background 0.2s',
                        }} />
                      );
                    })}
                    <span style={{ fontSize: '0.72rem', color: '#8E9B8E', marginLeft: '6px', whiteSpace: 'nowrap' }}>
                      {password.length >= 10 ? 'Strong' : password.length >= 8 ? 'Good' : password.length >= 6 ? 'Fair' : 'Weak'}
                    </span>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>
                  Confirm Password
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={17} style={iconStyle} />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={confirm}
                    onChange={e => setConfirm(e.target.value)}
                    required
                    style={{
                      ...inputStyle,
                      borderColor: confirm && confirm !== password ? '#E11D48' : confirm && confirm === password ? '#16A34A' : '#e0ddd6',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(s => !s)}
                    style={{
                      position: 'absolute', right: '14px', top: '50%',
                      transform: 'translateY(-50%)', color: '#8E9B8E', cursor: 'pointer',
                    }}
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {confirm && confirm !== password && (
                  <p style={{ fontSize: '0.78rem', color: '#E11D48', marginTop: '5px' }}>Passwords don't match</p>
                )}
                {confirm && confirm === password && (
                  <p style={{ fontSize: '0.78rem', color: '#16A34A', marginTop: '5px' }}>✓ Passwords match</p>
                )}
              </div>

              {/* Submit */}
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
                  ? <><Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> Updating…</>
                  : '🔐 Update Password'
                }
              </motion.button>

              <div style={{ textAlign: 'center', marginTop: '4px' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Remember your password?{' '}
                  <span
                    onClick={() => navigate('/auth')}
                    style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Log In
                  </span>
                </p>
              </div>
            </form>
          </>
        )}
      </motion.div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default ResetPassword;
