import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  User, Mail, Droplets, AlertCircle, Calendar,
  ArrowLeft, Edit2, X, Check, Loader
} from 'lucide-react';

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
const SKIN_TYPES = ['Oily', 'Dry', 'Combination', 'Normal', 'Sensitive'];
const CONCERN_OPTIONS = ['Acne', 'Pigmentation', 'Dullness', 'Dark Spots', 'Anti-aging', 'Hydration', 'Redness', 'Pores'];

function fmtDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
}

/* ─────────────────────────────────────────────
   InfoCard — reuses the same card style as Dashboard
───────────────────────────────────────────── */
const InfoCard = ({ label, value, icon, accent = '#7C4DFF' }) => (
  <div style={{
    background: 'white',
    borderRadius: '16px',
    padding: '18px 20px',
    border: '1px solid #EEE',
    boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
  }}>
    <div style={{
      width: '38px', height: '38px', borderRadius: '10px',
      background: `${accent}12`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
      color: accent,
    }}>
      {icon}
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#8E9B8E', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>
        {label}
      </p>
      <p style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.92rem', wordBreak: 'break-word', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {value || <span style={{ color: '#C0C4CC', fontWeight: 500 }}>—</span>}
      </p>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   EditModal — inline modal reusing existing card patterns
───────────────────────────────────────────── */
const EditModal = ({ user, token, onSaved, onClose }) => {
  const [name, setName] = useState(user?.name || '');
  const [skinType, setSkinType] = useState(user?.skin_type || '');
  const [concerns, setConcerns] = useState(
    user?.skin_concerns ? user.skin_concerns.split(',').map(s => s.trim()) : []
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const toggleConcern = (c) => {
    setConcerns(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  };

  const handleSave = async () => {
    if (!name.trim()) { setError('Name is required.'); return; }
    setSaving(true);
    setError('');
    try {
      const res = await fetch('http://localhost:3001/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: name.trim(), skin_type: skinType, skin_concerns: concerns.join(', ') }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save.');
      onSaved(data.user);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    /* Backdrop */
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(0,0,0,0.35)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
    }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.18 }}
        style={{
          background: 'white',
          borderRadius: '20px',
          padding: '28px',
          width: '100%',
          maxWidth: '460px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
          position: 'relative',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#1A1C1E' }}>
            Edit Profile
          </h2>
          <button onClick={onClose} style={{ color: '#8E9B8E', padding: '4px', borderRadius: '8px', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Name */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#5C635B', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: '7px' }}>
            Name
          </label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your name"
            style={{
              width: '100%', padding: '11px 14px',
              borderRadius: '10px', border: '1.5px solid #E0DDD6',
              fontSize: '0.88rem', fontFamily: 'Plus Jakarta Sans, sans-serif',
              color: '#1A1C1E', outline: 'none',
              transition: 'border-color 0.15s',
            }}
            onFocus={e => e.target.style.borderColor = '#7C4DFF'}
            onBlur={e => e.target.style.borderColor = '#E0DDD6'}
          />
        </div>

        {/* Skin Type */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#5C635B', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: '7px' }}>
            Skin Type
          </label>
          <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
            {SKIN_TYPES.map(t => (
              <button
                key={t}
                onClick={() => setSkinType(t === skinType ? '' : t)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '99px',
                  border: `1.5px solid ${skinType === t ? '#7C4DFF' : '#E0DDD6'}`,
                  background: skinType === t ? '#F3EFFF' : 'white',
                  color: skinType === t ? '#7C4DFF' : '#5C635B',
                  fontWeight: 700, fontSize: '0.78rem',
                  cursor: 'pointer', transition: 'all 0.14s ease',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Skin Concerns */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#5C635B', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: '7px' }}>
            Skin Concerns
          </label>
          <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
            {CONCERN_OPTIONS.map(c => (
              <button
                key={c}
                onClick={() => toggleConcern(c)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '99px',
                  border: `1.5px solid ${concerns.includes(c) ? '#7C4DFF' : '#E0DDD6'}`,
                  background: concerns.includes(c) ? '#F3EFFF' : 'white',
                  color: concerns.includes(c) ? '#7C4DFF' : '#5C635B',
                  fontWeight: 700, fontSize: '0.78rem',
                  cursor: 'pointer', transition: 'all 0.14s ease',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div style={{ marginBottom: '14px', padding: '10px 14px', borderRadius: '10px', background: '#FFF0F0', color: '#C0392B', fontSize: '0.82rem', fontWeight: 600 }}>
            {error}
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={onClose}
            style={{
              flex: 1, padding: '11px',
              borderRadius: '10px', border: '1.5px solid #E0DDD6',
              background: 'white', color: '#5C635B',
              fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              flex: 2, padding: '11px',
              borderRadius: '10px', border: 'none',
              background: saving ? '#A78BFA' : '#7C4DFF',
              color: 'white',
              fontWeight: 700, fontSize: '0.85rem', cursor: saving ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px',
              transition: 'background 0.15s',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            {saving ? <><Loader size={14} style={{ animation: 'spin 0.8s linear infinite' }} /> Saving…</> : <><Check size={14} /> Save Changes</>}
          </button>
        </div>

        <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        `}</style>
      </motion.div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   ProfilePage
───────────────────────────────────────────── */
const ProfilePage = ({ userData, setUserData, onLogout }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(searchParams.get('edit') === '1');
  const [error, setError] = useState('');

  const token = userData?.token;
  const mode = userData?.routine?.mode || userData?.routinePreference || 'product';

  // Theme colours matching the dashboard variants
  const accent = mode === 'natural' ? '#2A4D37' : mode === 'dermatologist' ? '#0369A1' : '#7C4DFF';
  const accentBg = mode === 'natural' ? '#EAF2E3' : mode === 'dermatologist' ? '#E0F2FE' : '#F3EFFF';

  useEffect(() => {
    if (!token) { navigate('/auth'); return; }
    fetch('http://localhost:3001/api/profile', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(data => {
        if (data.user) setProfile(data.user);
        else setError(data.error || 'Failed to load profile.');
      })
      .catch(() => setError('Could not connect to server.'))
      .finally(() => setLoading(false));
  }, [token, navigate]);

  const handleSaved = (updatedUser) => {
    setProfile(updatedUser);
    setEditOpen(false);
    // Sync name into global userData so the dropdown shows updated name
    setUserData(prev => ({
      ...prev,
      user: { ...prev.user, ...updatedUser },
    }));
    // Also update localStorage
    const stored = localStorage.getItem('skinzy_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        localStorage.setItem('skinzy_user', JSON.stringify({ ...parsed, ...updatedUser }));
      } catch (_) {}
    }
  };

  /* ── Analysis data from saved state ── */
  const analysisData = userData?.imageAnalysis || null;
  const skinTypeDisplay = profile?.skin_type
    || analysisData?.skin_type
    || '—';
  const skinConcernsDisplay = profile?.skin_concerns
    || analysisData?.primary_concern
    || '—';

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#F4F0FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <Loader size={32} color={accent} style={{ animation: 'spin 0.8s linear infinite', marginBottom: '12px' }} />
          <p style={{ color: '#5C635B', fontSize: '0.9rem' }}>Loading profile…</p>
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', background: '#F4F0FF', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ background: 'white', borderRadius: '20px', padding: '36px', maxWidth: '400px', textAlign: 'center', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
          <AlertCircle size={36} color="#C0392B" style={{ marginBottom: '12px' }} />
          <p style={{ color: '#C0392B', fontWeight: 700, marginBottom: '16px' }}>{error}</p>
          <button onClick={() => navigate('/')} style={{ padding: '10px 24px', background: accent, color: 'white', borderRadius: '10px', fontWeight: 700, cursor: 'pointer' }}>
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F4F0FF' }}>
      {/* ── Topbar — identical structure to Dashboard topbars ── */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid #EEE',
        padding: '14px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', background: accent, borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={17} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#1A1C1E' }}>
            Skinzy
          </span>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ padding: '5px 14px', borderRadius: '99px', background: accentBg, color: accent, fontSize: '0.78rem', fontWeight: 700, border: `1px solid ${accent}30` }}>
            My Profile
          </span>
          <button
            onClick={() => navigate(-1)}
            style={{
              padding: '7px 14px', borderRadius: '9px', border: '1px solid #E0DDD6',
              background: 'white', fontSize: '0.8rem', fontWeight: 600, color: '#5C635B', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '5px',
            }}
          >
            <ArrowLeft size={13} /> Back
          </button>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '30px 22px' }}>

        {/* Profile header card */}
        <motion.div
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          style={{
            background: `linear-gradient(155deg, ${accent}DD, ${accent})`,
            borderRadius: '20px',
            padding: '28px',
            color: 'white',
            marginBottom: '18px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative circle */}
          <div style={{ position: 'absolute', top: -20, right: -20, width: '120px', height: '120px', background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
            {/* Avatar */}
            <div style={{
              width: '70px', height: '70px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)',
              border: '2px solid rgba(255,255,255,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.6rem', fontWeight: 800,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              flexShrink: 0,
            }}>
              {profile?.name ? profile.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '?'}
            </div>

            <div style={{ flex: 1 }}>
              <h1 style={{
                fontSize: '1.5rem', fontWeight: 800, color: 'white',
                fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: '4px',
              }}>
                {profile?.name || 'Your Name'}
              </h1>
              <p style={{ opacity: 0.8, fontSize: '0.85rem' }}>{profile?.email}</p>
              {profile?.created_at && (
                <p style={{ opacity: 0.65, fontSize: '0.75rem', marginTop: '4px' }}>
                  Member since {fmtDate(profile.created_at)}
                </p>
              )}
            </div>

            {/* Edit button */}
            <button
              onClick={() => setEditOpen(true)}
              style={{
                padding: '10px 20px',
                borderRadius: '99px',
                background: 'rgba(255,255,255,0.2)',
                border: '1.5px solid rgba(255,255,255,0.35)',
                color: 'white',
                fontWeight: 700, fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                transition: 'background 0.15s',
                backdropFilter: 'blur(8px)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            >
              <Edit2 size={13} /> Edit Profile
            </button>
          </div>
        </motion.div>

        {/* Info cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            <InfoCard label="Skin Type" value={skinTypeDisplay} icon={<Droplets size={17} />} accent={accent} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
            <InfoCard label="Email" value={profile?.email} icon={<Mail size={17} />} accent={accent} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
            <InfoCard label="Skin Concerns" value={skinConcernsDisplay} icon={<AlertCircle size={17} />} accent={accent} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.20 }}>
            <InfoCard
              label="Member Since"
              value={fmtDate(profile?.created_at)}
              icon={<Calendar size={17} />}
              accent={accent}
            />
          </motion.div>
        </div>

        {/* Analysis history banner (if available) */}
        {analysisData && (
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}
            style={{
              background: 'white', borderRadius: '20px', padding: '20px 24px',
              border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
              marginBottom: '18px',
            }}
          >
            <h3 style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.92rem', marginBottom: '14px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              📊 Latest Skin Analysis
            </h3>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {[
                { label: 'Overall Score', value: `${analysisData.overall_health_score ?? '—'}/100` },
                { label: 'Acne', value: analysisData.acne || '—' },
                { label: 'Pigmentation', value: analysisData.pigmentation || '—' },
                { label: 'Sensitivity', value: analysisData.sensitivity || '—' },
              ].map(item => (
                <div key={item.label} style={{
                  flex: '1 1 120px', padding: '12px 14px', borderRadius: '12px',
                  background: accentBg, border: `1px solid ${accent}20`,
                  textAlign: 'center',
                }}>
                  <p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#8E9B8E', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>
                    {item.label}
                  </p>
                  <p style={{ fontWeight: 800, color: accent, fontSize: '0.9rem', fontFamily: 'Plus Jakarta Sans, sans-serif', textTransform: 'capitalize' }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('/results')}
              style={{
                marginTop: '14px', width: '100%', padding: '10px',
                borderRadius: '10px', border: `1.5px solid ${accent}30`,
                background: accentBg, color: accent,
                fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
            >
              View Full Analysis →
            </button>
          </motion.div>
        )}

        {/* Quick nav back to dashboard */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              width: '100%', padding: '14px',
              borderRadius: '16px',
              background: `linear-gradient(135deg, ${accent}EE, ${accent})`,
              color: 'white', fontWeight: 700, fontSize: '0.9rem',
              cursor: 'pointer', border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              boxShadow: `0 8px 24px ${accent}30`,
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Back to Dashboard →
          </button>
        </motion.div>
      </div>

      {/* Edit Modal */}
      {editOpen && (
        <EditModal
          user={{ ...profile, skin_type: skinTypeDisplay, skin_concerns: skinConcernsDisplay }}
          token={token}
          onSaved={handleSaved}
          onClose={() => setEditOpen(false)}
        />
      )}
    </div>
  );
};

export default ProfilePage;
