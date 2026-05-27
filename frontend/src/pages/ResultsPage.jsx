import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Droplets, Flame, Shield, Leaf, Sparkles, ArrowRight, Star, AlertCircle } from 'lucide-react';

const ScoreRing = ({ score }) => {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 75 ? '#2A4D37' : score >= 55 ? '#D4A373' : '#c0392b';

  return (
    <div style={{ position: 'relative', width: '140px', height: '140px', margin: '0 auto 16px auto' }}>
      <svg width="140" height="140" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="70" cy="70" r="54" fill="none" stroke="#E8EDE6" strokeWidth="10" />
        <motion.circle
          cx="70" cy="70" r="54"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: '2rem', fontWeight: 800, color: color, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{score}</span>
        <span style={{ fontSize: '0.65rem', color: '#5C635B', fontWeight: 600, letterSpacing: '1px' }}>/ 100</span>
      </div>
    </div>
  );
};

const ProgressBar = ({ label, value, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    style={{ marginBottom: '20px' }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={14} color={color} />
        </div>
        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1A1C1E' }}>{label}</span>
      </div>
      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: color }}>{value}%</span>
    </div>
    <div style={{ height: '8px', background: '#EEE', borderRadius: '99px', overflow: 'hidden' }}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: delay + 0.2 }}
        style={{ height: '100%', borderRadius: '99px', background: `linear-gradient(90deg, ${color}88, ${color})` }}
      />
    </div>
  </motion.div>
);

const NeedsChip = ({ label, icon, bg, textColor }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '8px',
    padding: '10px 18px', borderRadius: '99px',
    background: bg, color: textColor, fontWeight: 600, fontSize: '0.85rem'
  }}>
    <span style={{ fontSize: '1rem' }}>{icon}</span>
    {label}
  </div>
);

const ResultsPage = ({ userData }) => {
  const navigate = useNavigate();
  const profile = userData.profile || {
    type: 'Combination',
    concerns: ['Acne', 'Pigmentation'],
    sensitivity: 'Medium',
    score: 72,
    ingredients: { recommended: ['Niacinamide', 'Hyaluronic Acid', 'Vitamin C'], avoid: ['Alcohol', 'Fragrance'] },
    insight: 'Your skin has a good foundation. Focus on oil balance and gentle brightening for best results.'
  };

  const displayInsight = profile.aiInsights?.insight || profile.insight || 'Your skin needs a balanced routine focused on hydration and targeted care.';
  const recommendedIngredients = profile.aiInsights?.ingredients?.recommended?.map(i => i.name) || profile.ingredients?.recommended || [];
  const avoidIngredients = profile.aiInsights?.ingredients?.avoid?.map(i => i.name) || profile.ingredients?.avoid || [];

  // Compute progress bars from profile
  const hydration = profile.type === 'Dry' ? 35 : profile.type === 'Normal' ? 75 : profile.type === 'Oily' ? 55 : 60;
  const oilBalance = profile.type === 'Oily' ? 25 : profile.type === 'Combination' ? 50 : profile.type === 'Dry' ? 80 : 70;
  const acneControl = profile.concerns?.includes('Acne') ? 30 : profile.concerns?.includes('Pores') ? 55 : 78;
  const sensitivity = profile.sensitivity === 'High' ? 20 : profile.sensitivity === 'Medium' ? 55 : 82;

  // Needs chips
  const needs = [];
  if (hydration < 65) needs.push({ label: 'Deep Hydration', icon: '💧', bg: '#E8F4FD', textColor: '#1A6B9E' });
  if (oilBalance < 60) needs.push({ label: 'Oil Balancing', icon: '✨', bg: '#FFF3E0', textColor: '#B45309' });
  if (acneControl < 60) needs.push({ label: 'Acne Control', icon: '🌿', bg: '#EAF2E3', textColor: '#2A4D37' });
  if (sensitivity < 60) needs.push({ label: 'Skin Calming', icon: '🌸', bg: '#FDE8F0', textColor: '#9B2355' });
  if (needs.length === 0) needs.push({ label: 'Glow Maintenance', icon: '⭐', bg: '#EAF2E3', textColor: '#2A4D37' });

  const scoreLabel = profile.score >= 80 ? 'Great Skin Health' : profile.score >= 60 ? 'Good Baseline' : 'Needs Attention';
  const mainConcern = profile.concerns?.[0] || 'General Care';

  return (
    <div style={{ minHeight: '100vh', background: '#FBF9F4', padding: '50px 20px' }}>
      <div style={{ maxWidth: '1020px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#2A4D3715', borderRadius: '99px', padding: '6px 18px', marginBottom: '16px' }}>
            <Sparkles size={14} color="#2A4D37" />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2A4D37', letterSpacing: '1px', textTransform: 'uppercase' }}>Analysis Complete</span>
          </div>
          <h1 style={{ fontSize: '2.8rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '10px', lineHeight: 1.2 }}>
            Your Skin Profile Is Ready
          </h1>
          <p style={{ color: '#5C635B', fontSize: '1.05rem' }}>Personalized insights crafted just for you</p>
        </motion.div>

        {/* Top Cards Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '28px' }}>
          {/* Skin Type */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
            style={{ background: 'white', borderRadius: '20px', padding: '28px 24px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #F0EDE6' }}>
            <p style={{ fontSize: '0.72rem', letterSpacing: '2px', color: '#5C635B', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Skin Type</p>
            <h2 style={{ fontSize: '2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#2A4D37', fontWeight: 800 }}>{profile.type}</h2>
            <p style={{ fontSize: '0.82rem', color: '#5C635B', marginTop: '8px' }}>Your natural skin tendency</p>
          </motion.div>

          {/* Health Score */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ background: 'white', borderRadius: '20px', padding: '28px 24px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #F0EDE6', textAlign: 'center' }}>
            <ScoreRing score={profile.score} />
            <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#2A4D37' }}>{scoreLabel}</p>
          </motion.div>

          {/* Main Concern */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ background: 'white', borderRadius: '20px', padding: '28px 24px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #F0EDE6' }}>
            <p style={{ fontSize: '0.72rem', letterSpacing: '2px', color: '#5C635B', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Main Concern</p>
            <h2 style={{ fontSize: '1.7rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#D4A373', fontWeight: 800, lineHeight: 1.2 }}>{mainConcern}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' }}>
              {(profile.concerns || []).slice(0, 3).map((c, i) => (
                <span key={i} style={{ padding: '4px 12px', background: '#EAF2E3', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 600, color: '#2A4D37' }}>{c}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Main Content Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
          {/* Progress Bars */}
          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ background: 'white', borderRadius: '20px', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #F0EDE6' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '24px', color: '#1A1C1E' }}>Skin Metrics</h3>
            <ProgressBar label="Hydration Level" value={hydration} icon={Droplets} color="#1A6B9E" delay={0.4} />
            <ProgressBar label="Acne Control" value={acneControl} icon={Leaf} color="#2A4D37" delay={0.5} />
            <ProgressBar label="Oil Balance" value={oilBalance} icon={Flame} color="#B45309" delay={0.6} />
            <ProgressBar label="Sensitivity" value={sensitivity} icon={Shield} color="#9B2355" delay={0.7} />
          </motion.div>

          {/* What Your Skin Needs + AI Insight */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}
              style={{ background: 'white', borderRadius: '20px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #F0EDE6' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', color: '#1A1C1E' }}>🌿 What Your Skin Needs</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {needs.map((n, i) => <NeedsChip key={i} {...n} />)}
              </div>
            </motion.div>

            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ background: 'linear-gradient(135deg, #2A4D37, #3D6B4F)', borderRadius: '20px', padding: '28px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Star size={16} color="#D4A373" fill="#D4A373" />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#D4A373', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {profile.aiInsights ? 'AI Insight' : 'Skin Coach Says'}
                </span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '0.95rem', lineHeight: 1.7, fontStyle: 'italic' }}>
                "{displayInsight}"
              </p>
            </motion.div>
          </div>
        </div>

        {/* Ingredient Compatibility */}
        {(recommendedIngredients.length > 0 || avoidIngredients.length > 0) && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}
            style={{ background: 'white', borderRadius: '20px', padding: '28px 32px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #F0EDE6', marginBottom: '36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <AlertCircle size={18} color="#2A4D37" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1A1C1E' }}>Ingredient Compatibility</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              {recommendedIngredients.length > 0 && (
                <div>
                  <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2A4D37', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>✓ Works Well For You</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {recommendedIngredients.map((ing, i) => (
                      <span key={i} style={{ padding: '6px 14px', background: '#EAF2E3', borderRadius: '99px', fontSize: '0.82rem', fontWeight: 600, color: '#2A4D37', border: '1px solid #C8DFC0' }}>{ing}</span>
                    ))}
                  </div>
                </div>
              )}
              {avoidIngredients.length > 0 && (
                <div>
                  <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#C0392B', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>✗ Best to Avoid</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {avoidIngredients.map((ing, i) => (
                      <span key={i} style={{ padding: '6px 14px', background: '#FDE8E8', borderRadius: '99px', fontSize: '0.82rem', fontWeight: 600, color: '#C0392B', border: '1px solid #F5C6C6' }}>{ing}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} style={{ textAlign: 'center' }}>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 16px 40px rgba(42,77,55,0.3)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/approach')}
            style={{
              padding: '18px 56px',
              background: 'linear-gradient(135deg, #2A4D37, #3D6B4F)',
              color: 'white',
              borderRadius: '99px',
              fontSize: '1.1rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 8px 25px rgba(42,77,55,0.25)',
              fontFamily: 'Plus Jakarta Sans, sans-serif'
            }}
          >
            Build My Skincare Plan <ArrowRight size={20} />
          </motion.button>
          <p style={{ marginTop: '14px', fontSize: '0.85rem', color: '#5C635B' }}>Choose your approach: Natural, Product-Based, or Clinical</p>
        </motion.div>
      </div>
    </div>
  );
};

export default ResultsPage;
