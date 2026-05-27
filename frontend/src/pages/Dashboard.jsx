import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Circle, TrendingUp, Camera, ArrowRight, Sun, Moon, Leaf, ChevronRight, Star, RotateCcw, Calendar } from 'lucide-react';
import ProfileDropdown from '../components/ProfileDropdown';
import SkincareReminderWidget from '../components/SkincareReminderWidget';

/* ── Time greeting ── */
function greeting() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return { text: 'Good Morning', emoji: '🌅' };
  if (h >= 12 && h < 17) return { text: 'Good Afternoon', emoji: '☀️' };
  if (h >= 17 && h < 21) return { text: 'Good Evening', emoji: '🌿' };
  return { text: 'Good Night', emoji: '🌙' };
}

const STEP_EMOJI = { cleanser: '🧼', 'evening cleanser': '🧼', toner: '💦', serum: '✨', moisturizer: '🌿', sunscreen: '☀️', treatment: '🧪', 'sun care': '☀️' };
function getEmoji(s = '') { const k = s.toLowerCase(); for (const [key, v] of Object.entries(STEP_EMOJI)) { if (k.includes(key)) return v; } return '💧'; }

/* ══════════════════════════════════════
   AYURVEDIC DASHBOARD
══════════════════════════════════════ */
const AyurvedicDashboard = ({ userData, navigate, g, onLogout }) => {
  const [amDone, setAmDone] = useState({});
  const [pmDone, setPmDone] = useState({});
  const [tab, setTab] = useState('am');

  React.useEffect(() => {
    const fetchProgress = async () => {
      const token = localStorage.getItem('skinzy_token');
      if (!token) return;
      try {
        const today = new Date().toISOString().split('T')[0];
        const res = await fetch(`http://localhost:3001/api/progress?date=${today}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.completed_steps) {
            setAmDone(data.completed_steps.am || {});
            setPmDone(data.completed_steps.pm || {});
          }
        }
      } catch (e) {
        console.error("Failed to load progress:", e);
      }
    };
    fetchProgress();
  }, []);

  const handleToggle = (stepId, currentDoneMap, isAm) => {
    const newState = { ...currentDoneMap, [stepId]: !currentDoneMap[stepId] };
    if (isAm) setAmDone(newState); else setPmDone(newState);
    
    const token = localStorage.getItem('skinzy_token');
    if (token) {
      const today = new Date().toISOString().split('T')[0];
      fetch('http://localhost:3001/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          date: today,
          completed_steps: {
            am: isAm ? newState : amDone,
            pm: isAm ? pmDone : newState
          }
        })
      }).catch(e => console.error("Failed to save progress", e));
    }
  };

  const skinType = userData?.profile?.type || 'Combination';
  const score = userData?.profile?.score || 72;
  const concerns = userData?.profile?.concerns || [];
  const planType = userData?.planType || 'weekly';
  const routine = userData?.routine;

  const amSteps = routine?.am || [
    { id: 'a1', step: 'Cleanse', name: 'Neem & Besan Wash', emoji: '🌿' },
    { id: 'a2', step: 'Tone', name: 'Green Tea Toner', emoji: '🍵' },
    { id: 'a3', step: 'Moisturize', name: 'Aloe Vera Gel', emoji: '🌵' },
  ];
  const pmSteps = routine?.pm || [
    { id: 'p1', step: 'Cleanse', name: 'Honey & Milk Cleanser', emoji: '🍯' },
    { id: 'p2', step: 'Treat', name: 'Tea Tree Spot Serum', emoji: '🫧' },
    { id: 'p3', step: 'Moisturize', name: 'Aloe & Cucumber Cream', emoji: '🥒' },
  ];

  const activeSteps = tab === 'am' ? amSteps : pmSteps;
  const doneMap = tab === 'am' ? amDone : pmDone;
  const setDone = tab === 'am' ? setAmDone : setPmDone;

  const amDone_ = amSteps.filter(s => amDone[s.id]).length;
  const pmDone_ = pmSteps.filter(s => pmDone[s.id]).length;
  const total = amSteps.length + pmSteps.length;
  const done = amDone_ + pmDone_;
  const pct = Math.round((done / total) * 100);
  const displayScore = Math.min(100, score + done * 2);

  const suggestions = [
    concerns.includes('Acne') ? { icon: '🌿', title: 'Clay Mask Day!', body: 'Today is a great day for your Multani mitti mask — 15 mins for deep cleanse.', accent: '#2A4D37', bg: '#EAF2E3' } : null,
    concerns.includes('Dullness') ? { icon: '✨', title: 'Turmeric Boost', body: 'Add a pinch of turmeric to your moisturizer for an extra glow tonight.', accent: '#B45309', bg: '#FFF8EE' } : null,
    { icon: '💧', body: 'Drink 8 glasses of water today. Hydration is 50% of your skincare.', title: 'Hydration Reminder', accent: '#0369A1', bg: '#E0F2FE' },
  ].filter(Boolean).slice(0, 2);

  return (
    <div style={{ minHeight: '100vh', background: '#F4F2ED' }}>
      {/* Topbar */}
      <div style={{ background: 'white', borderBottom: '1px solid #EEE', padding: '14px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', background: '#2A4D37', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Leaf size={17} color="white" /></div>
          <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#1A1C1E' }}>Skinzy</span>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ padding: '5px 14px', borderRadius: '99px', background: '#EAF2E3', color: '#2A4D37', fontSize: '0.78rem', fontWeight: 700, border: '1px solid #C8DFC0' }}>🌿 Ayurvedic · {planType === 'monthly' ? 'Monthly' : 'Weekly'}</span>
          <ProfileDropdown userData={userData} onLogout={onLogout} accentColor="#2A4D37" />
        </div>
      </div>

      <div style={{ maxWidth: '1020px', margin: '0 auto', padding: '30px 22px' }}>
        <motion.div initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '1.8rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '4px' }}>{g.emoji} {g.text}!</h1>
          <p style={{ color: '#5C635B', fontSize: '0.92rem' }}>Your natural remedies for <strong style={{ color: '#2A4D37' }}>{skinType}</strong> skin today.</p>
        </motion.div>

        {/* Score + Progress */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '18px', marginBottom: '18px' }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            style={{ background: 'linear-gradient(155deg, #2A4D37, #3D6B4F)', borderRadius: '20px', padding: '24px', color: 'white', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -16, right: -16, width: '80px', height: '80px', background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }} />
            <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.75, marginBottom: '5px' }}>Skin Health Score</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '5px', marginBottom: '10px' }}>
              <span style={{ fontSize: '2.8rem', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif', lineHeight: 1 }}>{displayScore}</span>
              <span style={{ opacity: 0.6, marginBottom: '6px' }}>/100</span>
            </div>
            {done > 0 && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.14)', borderRadius: '99px', padding: '4px 12px' }}>
                <TrendingUp size={12} color="#D4A373" /><span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#D4A373' }}>+{done * 2} from today</span>
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
            style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
              <h3 style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.92rem' }}>Today's Progress</h3>
              <span style={{ fontWeight: 800, color: '#2A4D37', fontSize: '0.82rem' }}>{done}/{total} done</span>
            </div>
            <div style={{ height: '8px', background: '#F0EDE6', borderRadius: '99px', overflow: 'hidden', marginBottom: '12px' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: 'easeOut' }}
                style={{ height: '100%', borderRadius: '99px', background: 'linear-gradient(90deg, #2A4D37, #5A8F6D)' }} />
            </div>
            <div style={{ display: 'flex', gap: '18px' }}>
              {[{ icon: <Sun size={12} color="#B45309" />, label: 'Morning', done: amDone_, total: amSteps.length }, { icon: <Moon size={12} color="#5B21B6" />, label: 'Night', done: pmDone_, total: pmSteps.length }].map(r => (
                <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>{r.icon}<span style={{ fontSize: '0.8rem', color: '#5C635B' }}>{r.label}: <strong style={{ color: '#1A1C1E' }}>{r.done}/{r.total}</strong></span></div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Checklist + Coach */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '18px', marginBottom: '18px' }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}
            style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.95rem' }}>Today's Remedy Checklist</h3>
              <div style={{ background: '#F4F2ED', borderRadius: '9px', padding: '3px', display: 'flex', gap: '3px' }}>
                {['am', 'pm'].map(t => (
                  <button key={t} onClick={() => setTab(t)} style={{ padding: '5px 12px', borderRadius: '7px', background: tab === t ? 'white' : 'transparent', color: tab === t ? '#1A1C1E' : '#5C635B', fontWeight: 700, fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '4px', transition: 'all 0.15s ease', cursor: 'pointer', boxShadow: tab === t ? '0 2px 6px rgba(0,0,0,0.07)' : 'none' }}>
                    {t === 'am' ? <Sun size={11} /> : <Moon size={11} />}{t === 'am' ? 'Morning' : 'Night'}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {activeSteps.map((step, idx) => {
                const stepId = step.id || step.name || `${tab}-${idx}`;
                const done_ = doneMap[stepId] || false;
                const emoji = step.emoji || getEmoji(step.step);
                return (
                  <motion.div key={stepId} whileTap={{ scale: 0.98 }} onClick={() => handleToggle(stepId, doneMap, tab === 'am')}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 13px', borderRadius: '12px', cursor: 'pointer', background: done_ ? '#EAF2E3' : '#FAFAF9', border: `1.5px solid ${done_ ? '#C8DFC0' : '#F0EDE6'}`, transition: 'all 0.15s ease' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: done_ ? '#2A4D3718' : '#F4F2ED', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95rem', flexShrink: 0 }}>{emoji}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.65rem', fontWeight: 700, color: done_ ? '#2A4D37' : '#8E9B8E', textTransform: 'uppercase', letterSpacing: '1px' }}>{step.step}</p>
                      <p style={{ fontWeight: 600, fontSize: '0.85rem', color: done_ ? '#2A4D37' : '#1A1C1E', textDecoration: done_ ? 'line-through' : 'none' }}>{step.name}</p>
                    </div>
                    <div style={{ color: done_ ? '#2A4D37' : '#DDD', flexShrink: 0 }}>{done_ ? <CheckCircle2 size={20} strokeWidth={2.5} /> : <Circle size={20} />}</div>
                  </motion.div>
                );
              })}
            </div>
            <button onClick={() => navigate('/builder')} style={{ width: '100%', marginTop: '14px', padding: '10px', borderRadius: '10px', border: '1.5px solid #EEE', background: 'white', color: '#5C635B', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontWeight: 600, fontSize: '0.83rem', cursor: 'pointer' }}>
              Edit Routine <ChevronRight size={14} />
            </button>
          </motion.div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              style={{ background: 'white', borderRadius: '20px', padding: '20px', border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '14px' }}>
                <Star size={14} color="#D4A373" fill="#D4A373" />
                <h3 style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.92rem' }}>Today's Coach Tips</h3>
              </div>
              {suggestions.map((s, i) => (
                <div key={i} style={{ padding: '12px', borderRadius: '12px', background: s.bg, border: `1px solid ${s.accent}18`, marginBottom: i < suggestions.length - 1 ? '10px' : 0 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1rem', flexShrink: 0 }}>{s.icon}</span>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.82rem', color: s.accent, marginBottom: '2px' }}>{s.title}</p>
                      <p style={{ fontSize: '0.77rem', color: '#5C635B', lineHeight: 1.5 }}>{s.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}
              style={{ background: 'white', borderRadius: '20px', padding: '18px 20px', border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div><p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#8E9B8E', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' }}>Skin Type</p><p style={{ fontWeight: 800, color: '#2A4D37', fontSize: '1.1rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{skinType}</p></div>
                <div style={{ textAlign: 'right' }}><p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#8E9B8E', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' }}>Focus</p><p style={{ fontWeight: 700, color: '#D4A373', fontSize: '0.9rem' }}>{concerns[0] || 'Glow'}</p></div>
              </div>
              <button onClick={() => navigate('/results')} style={{ width: '100%', padding: '9px', borderRadius: '9px', border: '1.5px solid #C8DFC0', background: '#EAF2E3', color: '#2A4D37', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                Full Analysis <ArrowRight size={13} />
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
              <SkincareReminderWidget accentColor="#2A4D37" />
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}
          style={{ background: 'linear-gradient(135deg, #1B3224, #2A4D37)', borderRadius: '20px', padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <h3 style={{ color: 'white', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '5px' }}>🔄 Re-Analyze or Change Plan</h3>
            <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.83rem' }}>Upload a fresh selfie or switch to a different approach.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate('/approach')} style={{ padding: '11px 20px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', border: '1.5px solid rgba(255,255,255,0.2)' }}>
              <RotateCcw size={14} /> Change Approach
            </motion.button>
            <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate('/upload')} style={{ padding: '11px 22px', background: '#D4A373', color: 'white', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 12px rgba(212,163,115,0.4)', cursor: 'pointer' }}>
              <Camera size={15} /> Scan Again
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════
   PRODUCT DASHBOARD
══════════════════════════════════════ */
const ProductDashboard = ({ userData, navigate, g, onLogout }) => {
  const [amDone, setAmDone] = useState({});
  const [pmDone, setPmDone] = useState({});
  const [tab, setTab] = useState('am');

  React.useEffect(() => {
    const fetchProgress = async () => {
      const token = localStorage.getItem('skinzy_token');
      if (!token) return;
      try {
        const today = new Date().toISOString().split('T')[0];
        const res = await fetch(`http://localhost:3001/api/progress?date=${today}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.completed_steps) {
            setAmDone(data.completed_steps.am || {});
            setPmDone(data.completed_steps.pm || {});
          }
        }
      } catch (e) {
        console.error("Failed to load progress:", e);
      }
    };
    fetchProgress();
  }, []);

  const handleToggle = (stepId, currentDoneMap, isAm) => {
    const newState = { ...currentDoneMap, [stepId]: !currentDoneMap[stepId] };
    if (isAm) setAmDone(newState); else setPmDone(newState);
    
    const token = localStorage.getItem('skinzy_token');
    if (token) {
      const today = new Date().toISOString().split('T')[0];
      fetch('http://localhost:3001/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          date: today,
          completed_steps: {
            am: isAm ? newState : amDone,
            pm: isAm ? pmDone : newState
          }
        })
      }).catch(e => console.error("Failed to save progress", e));
    }
  };

  const skinType = userData?.profile?.type || 'Combination';
  const score = userData?.profile?.score || 72;
  const concerns = userData?.profile?.concerns || [];
  const budget = userData?.budget || '₹500–₹1000';
  const routine = userData?.routine;
  const totalCost = routine?.totalCost || 0;

  const amSteps = routine?.am || [
    { id: 'm1', cat: 'cleanser', name: 'Salicylic Acid Cleanser', brand: 'Minimalist', price: 299 },
    { id: 'm2', cat: 'toner', name: 'Green Tea Toner', brand: 'Plum', price: 390 },
    { id: 'm3', cat: 'serum', name: 'Niacinamide 10%', brand: 'Minimalist', price: 599 },
    { id: 'm4', cat: 'sunscreen', name: 'SPF 50 Sunscreen', brand: 'Minimalist', price: 399 },
  ];
  const pmSteps = routine?.pm || [
    { id: 'n1', cat: 'cleanser', name: 'Gentle Cleanser', brand: 'Cetaphil', price: 333 },
    { id: 'n2', cat: 'serum', name: 'Niacinamide 10%', brand: 'Minimalist', price: 599 },
    { id: 'n3', cat: 'moisturizer', name: 'Oil-Free Moisturizer', brand: 'Plum', price: 350 },
  ];

  const activeSteps = tab === 'am' ? amSteps : pmSteps;
  const doneMap = tab === 'am' ? amDone : pmDone;
  const setDone = tab === 'am' ? setAmDone : setPmDone;

  const amDone_ = amSteps.filter(s => amDone[s.id]).length;
  const pmDone_ = pmSteps.filter(s => pmDone[s.id]).length;
  const total = amSteps.length + pmSteps.length;
  const done = amDone_ + pmDone_;
  const pct = Math.round((done / total) * 100);
  const displayScore = Math.min(100, score + done * 2);

  const suggestions = [
    concerns.includes('Acne') ? { icon: '💊', title: 'Double Cleanse at Night', body: 'Use oil cleanser first, then foam cleanser to fully remove SPF before actives.', accent: '#7C4DFF', bg: '#F3EFFF' } : null,
    concerns.includes('Pigmentation') ? { icon: '☀️', title: 'SPF is Non-Negotiable', body: 'Vitamin C + SPF combo in the AM stops new pigmentation from forming.', accent: '#B45309', bg: '#FFF8EE' } : null,
    { icon: '💡', title: 'Layer Correctly', body: 'Always apply from thinnest to thickest: toner → serum → moisturizer → SPF.', accent: '#5B21B6', bg: '#F3EFFF' },
  ].filter(Boolean).slice(0, 2);

  return (
    <div style={{ minHeight: '100vh', background: '#F4F0FF' }}>
      <div style={{ background: 'white', borderBottom: '1px solid #EEE', padding: '14px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', background: '#7C4DFF', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>🧴</div>
          <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#1A1C1E' }}>Skinzy</span>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ padding: '5px 14px', borderRadius: '99px', background: '#F3EFFF', color: '#7C4DFF', fontSize: '0.78rem', fontWeight: 700, border: '1px solid #D4C8FF' }}>🧴 Product-Based · {budget}</span>
          {totalCost > 0 && <span style={{ padding: '5px 14px', borderRadius: '99px', background: '#EAF2E3', color: '#2A4D37', fontSize: '0.78rem', fontWeight: 700, border: '1px solid #C8DFC0' }}>₹{totalCost} total</span>}
          <ProfileDropdown userData={userData} onLogout={onLogout} accentColor="#7C4DFF" />
        </div>
      </div>

      <div style={{ maxWidth: '1020px', margin: '0 auto', padding: '30px 22px' }}>
        <motion.div initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '1.8rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '4px' }}>{g.emoji} {g.text}!</h1>
          <p style={{ color: '#5C635B', fontSize: '0.92rem' }}>Your product routine for <strong style={{ color: '#7C4DFF' }}>{skinType}</strong> skin.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '18px', marginBottom: '18px' }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            style={{ background: 'linear-gradient(155deg, #5B21B6, #7C4DFF)', borderRadius: '20px', padding: '24px', color: 'white', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -14, right: -14, width: '70px', height: '70px', background: 'rgba(255,255,255,0.07)', borderRadius: '50%' }} />
            <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.75, marginBottom: '5px' }}>Skin Health Score</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '5px', marginBottom: '10px' }}>
              <span style={{ fontSize: '2.8rem', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif', lineHeight: 1 }}>{displayScore}</span>
              <span style={{ opacity: 0.6, marginBottom: '6px' }}>/100</span>
            </div>
            {totalCost > 0 && <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.14)', borderRadius: '99px', padding: '4px 12px' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700 }}>💰 Routine: ₹{totalCost}</span>
            </div>}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
            style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
              <h3 style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.92rem' }}>Today's Progress</h3>
              <span style={{ fontWeight: 800, color: '#7C4DFF', fontSize: '0.82rem' }}>{done}/{total} done</span>
            </div>
            <div style={{ height: '8px', background: '#F0EDE6', borderRadius: '99px', overflow: 'hidden', marginBottom: '12px' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: 'easeOut' }}
                style={{ height: '100%', borderRadius: '99px', background: 'linear-gradient(90deg, #7C4DFF, #A78BFA)' }} />
            </div>
            <div style={{ display: 'flex', gap: '18px' }}>
              {[{ icon: <Sun size={12} color="#B45309" />, label: 'Morning', done: amDone_, total: amSteps.length }, { icon: <Moon size={12} color="#5B21B6" />, label: 'Night', done: pmDone_, total: pmSteps.length }].map(r => (
                <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>{r.icon}<span style={{ fontSize: '0.8rem', color: '#5C635B' }}>{r.label}: <strong style={{ color: '#1A1C1E' }}>{r.done}/{r.total}</strong></span></div>
              ))}
            </div>
          </motion.div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '18px', marginBottom: '18px' }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}
            style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.95rem' }}>Today's Product Routine</h3>
              <div style={{ background: '#F4F2ED', borderRadius: '9px', padding: '3px', display: 'flex', gap: '3px' }}>
                {['am', 'pm'].map(t => (
                  <button key={t} onClick={() => setTab(t)} style={{ padding: '5px 12px', borderRadius: '7px', background: tab === t ? 'white' : 'transparent', color: tab === t ? '#1A1C1E' : '#5C635B', fontWeight: 700, fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '4px', transition: 'all 0.15s ease', cursor: 'pointer', boxShadow: tab === t ? '0 2px 6px rgba(0,0,0,0.07)' : 'none' }}>
                    {t === 'am' ? <Sun size={11} /> : <Moon size={11} />}{t === 'am' ? 'Morning' : 'Night'}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {activeSteps.map((step, idx) => {
                const stepId = step.id || step.name || `${tab}-${idx}`;
                const done_ = doneMap[stepId] || false;
                const emoji = getEmoji(step.cat || step.step || '');
                return (
                  <motion.div key={stepId} whileTap={{ scale: 0.98 }} onClick={() => handleToggle(stepId, doneMap, tab === 'am')}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 13px', borderRadius: '12px', cursor: 'pointer', background: done_ ? '#F3EFFF' : '#FAFAF9', border: `1.5px solid ${done_ ? '#D4C8FF' : '#F0EDE6'}`, transition: 'all 0.15s ease' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: done_ ? '#7C4DFF18' : '#F4F2ED', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95rem', flexShrink: 0 }}>{emoji}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.65rem', fontWeight: 700, color: done_ ? '#7C4DFF' : '#8E9B8E', textTransform: 'uppercase', letterSpacing: '1px' }}>{step.cat}</p>
                      <p style={{ fontWeight: 600, fontSize: '0.85rem', color: done_ ? '#7C4DFF' : '#1A1C1E', textDecoration: done_ ? 'line-through' : 'none' }}>{step.name}
                        {step.brand && <span style={{ color: '#8E9B8E', fontWeight: 400 }}> · {step.brand}</span>}
                      </p>
                    </div>
                    {step.price && <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#5C635B', flexShrink: 0 }}>₹{step.price}</span>}
                    <div style={{ color: done_ ? '#7C4DFF' : '#DDD', flexShrink: 0 }}>{done_ ? <CheckCircle2 size={20} strokeWidth={2.5} /> : <Circle size={20} />}</div>
                  </motion.div>
                );
              })}
            </div>
            <button onClick={() => navigate('/builder')} style={{ width: '100%', marginTop: '14px', padding: '10px', borderRadius: '10px', border: '1.5px solid #EEE', background: 'white', color: '#5C635B', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontWeight: 600, fontSize: '0.83rem', cursor: 'pointer' }}>
              Edit / Skip Steps <ChevronRight size={14} />
            </button>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              style={{ background: 'white', borderRadius: '20px', padding: '20px', border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '14px' }}>
                <Star size={14} color="#D4A373" fill="#D4A373" />
                <h3 style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.92rem' }}>Product Tips</h3>
              </div>
              {suggestions.map((s, i) => (
                <div key={i} style={{ padding: '12px', borderRadius: '12px', background: s.bg, border: `1px solid ${s.accent}18`, marginBottom: i < suggestions.length - 1 ? '10px' : 0 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1rem', flexShrink: 0 }}>{s.icon}</span>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.82rem', color: s.accent, marginBottom: '2px' }}>{s.title}</p>
                      <p style={{ fontSize: '0.77rem', color: '#5C635B', lineHeight: 1.5 }}>{s.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}
              style={{ background: 'white', borderRadius: '20px', padding: '18px 20px', border: '1px solid #EEE', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div><p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#8E9B8E', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' }}>Skin Type</p><p style={{ fontWeight: 800, color: '#7C4DFF', fontSize: '1.1rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{skinType}</p></div>
                <div style={{ textAlign: 'right' }}><p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#8E9B8E', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' }}>Budget</p><p style={{ fontWeight: 700, color: '#D4A373', fontSize: '0.88rem' }}>{budget}</p></div>
              </div>
              <button onClick={() => navigate('/results')} style={{ width: '100%', padding: '9px', borderRadius: '9px', border: '1.5px solid #D4C8FF', background: '#F3EFFF', color: '#7C4DFF', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                Full Skin Analysis <ArrowRight size={13} />
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
              <SkincareReminderWidget accentColor="#7C4DFF" />
            </motion.div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ background: 'linear-gradient(135deg, #3B1181, #7C4DFF)', borderRadius: '20px', padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <h3 style={{ color: 'white', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '5px' }}>🔄 Update Your Routine</h3>
            <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.83rem' }}>Change budget, skip steps or switch to Ayurvedic mode.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate('/approach')} style={{ padding: '11px 20px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', border: '1.5px solid rgba(255,255,255,0.2)' }}>
              <RotateCcw size={14} /> Change Plan
            </motion.button>
            <motion.button whileHover={{ scale: 1.03 }} onClick={() => navigate('/upload')} style={{ padding: '11px 22px', background: '#D4A373', color: 'white', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 12px rgba(212,163,115,0.4)', cursor: 'pointer' }}>
              <Camera size={15} /> Scan Again
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════
   DERMATOLOGIST DASHBOARD
══════════════════════════════════════ */
const DermatologistDashboard = ({ userData, navigate, g, onLogout }) => {
  const [appointments, setAppointments] = useState([]);
  
  React.useEffect(() => {
    const localAppts = localStorage.getItem('skinzy_appointments');
    if (localAppts) {
      try {
        setAppointments(JSON.parse(localAppts));
      } catch(e) {}
    }

    const fetchAppts = async () => {
      const token = localStorage.getItem('skinzy_token');
      if (!token) return;
      try {
        const res = await fetch('http://localhost:3001/api/appointments', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setAppointments(data.appointments);
          localStorage.setItem('skinzy_appointments', JSON.stringify(data.appointments));
        }
      } catch (e) {
        console.error("Failed to load appointments:", e);
      }
    };
    fetchAppts();
  }, []);

  const handleCancel = async (id) => {
    const token = localStorage.getItem('skinzy_token');
    if (!token) return;
    try {
      const res = await fetch(`http://localhost:3001/api/appointments/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setAppointments(prev => prev.filter(a => a.id !== id));
      }
    } catch (e) {
      console.error("Failed to cancel:", e);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F0F7FF' }}>
      <div style={{ background: 'white', borderBottom: '1px solid #E0EEF9', padding: '14px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', background: '#0369A1', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>🩺</div>
          <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#1A1C1E' }}>Skinzy</span>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ padding: '5px 14px', borderRadius: '99px', background: '#E0F2FE', color: '#0369A1', fontSize: '0.78rem', fontWeight: 700, border: '1px solid #BAE6FD' }}>🩺 Dermatologist Mode</span>
          <ProfileDropdown userData={userData} onLogout={onLogout} accentColor="#0369A1" />
        </div>
      </div>

      <div style={{ maxWidth: '780px', margin: '0 auto', padding: '52px 22px', textAlign: 'center' }}>
        <motion.div initial={{ y: -16, scale: 0.95, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }}>
          <div style={{ width: '90px', height: '90px', borderRadius: '24px', background: '#E0F2FE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.8rem', margin: '0 auto 24px auto', border: '2px solid #BAE6FD' }}>🩺</div>
          <h1 style={{ fontSize: '2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '12px' }}>{g.emoji} {g.text}!</h1>
          <p style={{ color: '#5C635B', fontSize: '1rem', maxWidth: '480px', margin: '0 auto 32px auto', lineHeight: 1.6 }}>
            You're in <strong style={{ color: '#0369A1' }}>Dermatologist Mode</strong>. No DIY routines here — book a professional consultation for personalized medical guidance.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '36px' }}>
            {[
              { icon: '💻', title: 'Online Consult', desc: 'Google Meet with doctor from home', color: '#0369A1', bg: '#E0F2FE', border: '#BAE6FD' },
              { icon: '🏥', title: 'Clinic Visit', desc: 'In-person exam at Indore clinics', color: '#2A4D37', bg: '#EAF2E3', border: '#C8DFC0' },
              { icon: '📋', title: 'Post-Consult Plan', desc: 'Doctor gives you a personalized routine', color: '#B45309', bg: '#FFF8EE', border: '#F5DFB0' },
            ].map(c => (
              <div key={c.title} style={{ background: c.bg, borderRadius: '16px', padding: '20px', border: `1.5px solid ${c.border}` }}>
                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{c.icon}</div>
                <h4 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: c.color, fontSize: '0.92rem', marginBottom: '6px' }}>{c.title}</h4>
                <p style={{ fontSize: '0.78rem', color: '#5C635B', lineHeight: 1.5 }}>{c.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => navigate('/dermatologist')}
              style={{ padding: '15px 36px', background: '#0369A1', color: 'white', borderRadius: '99px', fontWeight: 700, fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '10px', boxShadow: '0 8px 24px rgba(3,105,161,0.28)', cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <Calendar size={18} /> Book Appointment
            </motion.button>
            <motion.button whileHover={{ scale: 1.04 }} onClick={() => navigate('/approach')}
              style={{ padding: '15px 28px', background: 'white', color: '#5C635B', borderRadius: '99px', fontWeight: 700, fontSize: '1rem', border: '1.5px solid #E0DDD6', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <RotateCcw size={16} /> Switch Mode
            </motion.button>
          </div>

          {appointments.length > 0 && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ textAlign: 'left', background: 'white', borderRadius: '20px', padding: '24px', border: '1px solid #E0EEF9', boxShadow: '0 8px 30px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#1A1C1E', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={18} color="#0369A1" /> Your Upcoming Appointments
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {appointments.map(appt => (
                  <div key={appt.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '14px', border: '1.5px solid #E0F2FE', background: '#FAFDFF' }}>
                    <div>
                      <p style={{ fontWeight: 800, color: '#0369A1', fontSize: '1rem', marginBottom: '4px' }}>{appt.doctor_name}</p>
                      <p style={{ fontSize: '0.82rem', color: '#5C635B' }}>{appt.clinic}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.9rem', marginBottom: '4px' }}>
                        {new Date(appt.appointment_date).toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
                        <span style={{ padding: '4px 10px', background: appt.mode === 'online' ? '#E0F2FE' : '#F3EFFF', color: appt.mode === 'online' ? '#0369A1' : '#7C4DFF', borderRadius: '99px', fontSize: '0.7rem', fontWeight: 700, textTransform: 'capitalize' }}>
                          {appt.mode}
                        </span>
                        <button 
                          onClick={() => handleCancel(appt.id)}
                          style={{ padding: '4px 10px', background: '#FEE2E2', color: '#DC2626', borderRadius: '99px', fontSize: '0.7rem', fontWeight: 700, border: 'none', cursor: 'pointer' }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </motion.div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════
   ROUTER COMPONENT
══════════════════════════════════════ */
const Dashboard = ({ userData, setUserData, onLogout }) => {
  const navigate = useNavigate();
  const g = greeting();
  
  const storedMode = localStorage.getItem("skinzy_mode");
  const mode = storedMode || userData?.routinePreference || userData?.mode || userData?.routine?.mode || 'product';

  React.useEffect(() => {
    if (mode === 'dermatologist' && window.location.pathname !== '/dermatologist/dashboard') {
      navigate('/dermatologist/dashboard', { replace: true });
    }
  }, [mode, navigate]);

  if (mode === 'natural') return <AyurvedicDashboard userData={userData} navigate={navigate} g={g} onLogout={onLogout} />;
  if (mode === 'dermatologist') return <DermatologistDashboard userData={userData} navigate={navigate} g={g} onLogout={onLogout} />;
  return <ProductDashboard userData={userData} navigate={navigate} g={g} onLogout={onLogout} />;
};

export default Dashboard;
