import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, Star, Calendar, CalendarDays, Wallet, Leaf, FlaskConical, Stethoscope } from 'lucide-react';

/* ── Mode definitions ── */
const MODES = [
  {
    id: 'natural',
    title: 'Ayurvedic / Natural',
    subtitle: 'Home remedies & plant-based wellness',
    icon: '🌿',
    iconComponent: Leaf,
    color: '#2A4D37',
    lightBg: '#EAF2E3',
    borderColor: '#C8DFC0',
    tag: 'Most Gentle',
    tagEmoji: '🌱',
    benefits: [
      '100% natural ingredients only',
      'No commercial products — ever',
      'Neem, turmeric, aloe vera & more',
      'Weekly & monthly remedy plans',
      'Preparation method for each remedy',
    ],
    bestFor: 'Sensitive, dry, or allergy-prone skin',
    flow: 'Select Plan → Remedies Routine',
    nextStep: 'Select your plan type',
    warning: null,
  },
  {
    id: 'product',
    title: 'Product-Based',
    subtitle: 'Structured skincare with real brands',
    icon: '🧴',
    iconComponent: FlaskConical,
    color: '#7C4DFF',
    lightBg: '#F3EFFF',
    borderColor: '#D4C8FF',
    tag: 'Most Popular',
    tagEmoji: '🛍️',
    benefits: [
      'Commercial products ONLY',
      'Budget-filtered recommendations',
      'Cleanser → Toner → Serum → Sunscreen',
      'Skip optional steps to save cost',
      'Total routine cost shown',
    ],
    bestFor: 'Any skin type wanting structured care',
    flow: 'Select Budget → Product Routine',
    nextStep: 'Select your budget range',
    warning: null,
  },
  {
    id: 'dermatologist',
    title: 'Dermatologist',
    subtitle: 'Book a professional consultation',
    icon: '🩺',
    iconComponent: Stethoscope,
    color: '#0369A1',
    lightBg: '#E0F2FE',
    borderColor: '#BAE6FD',
    tag: 'Medical Grade',
    tagEmoji: '🔬',
    benefits: [
      'Book real doctors in Indore',
      'Online or offline consultations',
      'View ratings & experience',
      'Choose your time slot',
      'No DIY — professional guidance only',
    ],
    bestFor: 'Persistent acne, pigmentation, or medical concerns',
    flow: 'Browse Doctors → Book Appointment',
    nextStep: 'View dermatologists near you',
    warning: 'No routine generated — medical consultation only',
  },
];

/* ── Budget options (product mode only) ── */
const BUDGET_OPTIONS = [
  { id: '₹200–₹500', label: '₹200–₹500', desc: 'Essential routine only', emoji: '💚', max: 500 },
  { id: '₹500–₹1000', label: '₹500–₹1000', desc: 'Balanced 4-step routine', emoji: '💛', max: 1000 },
  { id: '₹1000–₹2000', label: '₹1000–₹2000', desc: 'Full premium routine', emoji: '🧡', max: 2000 },
  { id: 'No budget limit', label: 'No limit', desc: 'Best-in-class products', emoji: '❤️', max: 99999 },
];

const ApproachSelection = ({ setUserData, userData }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);       // 1 = mode, 2 = plan/budget
  const [selected, setSelected] = useState(null);
  const [planType, setPlanType] = useState('weekly');
  const [budget, setBudget] = useState('₹500–₹1000');
  const [hovered, setHovered] = useState(null);

  const concerns = userData?.profile?.concerns || [];
  const skinType = userData?.profile?.type || '';

  /* Smart recommendation */
  const getRecommended = () => {
    if (skinType === 'Sensitive' || concerns.includes('Sensitivity')) return 'natural';
    if (concerns.includes('Acne') || concerns.includes('Pigmentation')) return 'product';
    return 'product';
  };
  const recommendedId = getRecommended();

  const handleModeSelect = (id) => {
    setSelected(id);
    if (id === 'dermatologist') {
      // Dermatologist: skip plan step, go straight to booking
      localStorage.setItem("skinzy_mode", "dermatologist");
      setUserData(prev => ({ ...prev, routinePreference: 'dermatologist', budget: null, planType: null }));
      setTimeout(() => navigate('/dermatologist'), 300);
    } else {
      localStorage.setItem("skinzy_mode", id);
      setTimeout(() => setStep(2), 300);
    }
  };

  const handleConfirm = () => {
    setUserData(prev => ({
      ...prev,
      routinePreference: selected,
      budget: selected === 'product' ? budget : null,
      planType: selected === 'natural' ? planType : null,
    }));
    navigate('/builder');
  };

  const selectedMode = MODES.find(m => m.id === selected);

  return (
    <div style={{ minHeight: '100vh', background: '#FBF9F4', padding: '56px 20px' }}>
      <div style={{ maxWidth: selected === 'product' && step === 2 ? '720px' : '1060px', margin: '0 auto', transition: 'max-width 0.4s ease' }}>

        {/* Progress steps */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '40px' }}>
          {['Choose Mode', step === 2 && selected === 'natural' ? 'Choose Plan' : step === 2 && selected === 'product' ? 'Choose Budget' : ''].filter(Boolean).concat(['Done']).map((label, i, arr) => (
            <React.Fragment key={i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: step > i ? '#2A4D37' : step === i + 1 ? '#2A4D37' : '#E0DDD6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: step >= i + 1 ? 'white' : '#8E9B8E' }}>{i + 1}</span>
                </div>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: step === i + 1 ? '#1A1C1E' : '#8E9B8E' }}>{label}</span>
              </div>
              {i < arr.length - 1 && <div style={{ width: '24px', height: '2px', background: step > i + 1 ? '#2A4D37' : '#E0DDD6', marginTop: '12px', borderRadius: '1px' }} />}
            </React.Fragment>
          ))}
        </div>

        {/* STEP 1: Mode Selection */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div style={{ textAlign: 'center', marginBottom: '44px' }}>
                <h1 style={{ fontSize: '2.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '12px', lineHeight: 1.2 }}>
                  How Would You Like to Care for Your Skin?
                </h1>
                <p style={{ color: '#5C635B', fontSize: '1rem', maxWidth: '520px', margin: '0 auto' }}>
                  Choose your approach. Each mode works completely independently — no mixing.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '22px' }}>
                {MODES.map((mode, i) => {
                  const isRec = mode.id === recommendedId;
                  return (
                    <motion.div
                      key={mode.id}
                      initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
                      whileHover={{ y: -8, boxShadow: `0 20px 40px ${mode.color}22` }}
                      onHoverStart={() => setHovered(mode.id)}
                      onHoverEnd={() => setHovered(null)}
                      onClick={() => handleModeSelect(mode.id)}
                      style={{
                        background: 'white', borderRadius: '24px', padding: '34px 26px', cursor: 'pointer',
                        border: isRec ? `2px solid ${mode.color}` : '2px solid #F0EDE6',
                        boxShadow: isRec ? `0 8px 32px ${mode.color}20` : '0 4px 18px rgba(0,0,0,0.05)',
                        transition: 'all 0.25s ease', position: 'relative', display: 'flex', flexDirection: 'column',
                      }}
                    >
                      {isRec && (
                        <div style={{ position: 'absolute', top: '-13px', left: '50%', transform: 'translateX(-50%)', background: mode.color, color: 'white', borderRadius: '99px', padding: '4px 16px', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', whiteSpace: 'nowrap', boxShadow: `0 4px 14px ${mode.color}50` }}>
                          ⭐ Recommended
                        </div>
                      )}
                      <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: mode.lightBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '16px', border: `1px solid ${mode.borderColor}` }}>
                        {mode.icon}
                      </div>
                      <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: '99px', background: mode.lightBg, color: mode.color, fontSize: '0.68rem', fontWeight: 700, marginBottom: '10px', border: `1px solid ${mode.borderColor}` }}>
                        {mode.tagEmoji} {mode.tag}
                      </span>
                      <h3 style={{ fontSize: '1.25rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '4px' }}>{mode.title}</h3>
                      <p style={{ color: '#5C635B', fontSize: '0.83rem', marginBottom: '16px', lineHeight: 1.5 }}>{mode.subtitle}</p>
                      <hr style={{ border: 'none', borderTop: '1px solid #F0EDE6', marginBottom: '14px' }} />
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '14px' }}>
                        {mode.benefits.map((b, j) => (
                          <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: mode.lightBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px', border: `1px solid ${mode.borderColor}` }}>
                              <Check size={9} color={mode.color} strokeWidth={3} />
                            </div>
                            <span style={{ fontSize: '0.8rem', color: '#3A3D3A', lineHeight: 1.45 }}>{b}</span>
                          </div>
                        ))}
                      </div>
                      {mode.warning && (
                        <div style={{ padding: '8px 12px', background: '#FFF8EE', borderRadius: '10px', marginBottom: '12px', border: '1px solid #F5DFB0' }}>
                          <p style={{ fontSize: '0.75rem', color: '#B45309', fontWeight: 600 }}>⚠️ {mode.warning}</p>
                        </div>
                      )}
                      <div style={{ background: '#F8F9F8', borderRadius: '10px', padding: '8px 12px', marginBottom: '16px' }}>
                        <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#8E9B8E', marginBottom: '2px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Flow</p>
                        <p style={{ fontSize: '0.8rem', color: mode.color, fontWeight: 700 }}>{mode.flow}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '13px', background: mode.color, color: 'white', fontWeight: 700, fontSize: '0.88rem', transition: 'all 0.2s ease' }}>
                        {mode.nextStep} <ArrowRight size={15} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <p style={{ textAlign: 'center', color: '#8E9B8E', fontSize: '0.83rem', marginTop: '28px' }}>
                These modes never mix. Your entire experience will be tailored to the mode you choose.
              </p>
            </motion.div>
          )}

          {/* STEP 2a: Plan type — Natural only */}
          {step === 2 && selected === 'natural' && (
            <motion.div key="plan" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#EAF2E3', borderRadius: '99px', padding: '6px 18px', marginBottom: '14px', border: '1px solid #C8DFC0' }}>
                  <span>🌿</span><span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#2A4D37', letterSpacing: '1px', textTransform: 'uppercase' }}>Ayurvedic Mode Selected</span>
                </div>
                <h1 style={{ fontSize: '2.2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '10px' }}>Choose Your Plan Type</h1>
                <p style={{ color: '#5C635B', fontSize: '0.95rem' }}>Both plans use only natural remedies. Routines adapt per plan.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px', maxWidth: '720px', margin: '0 auto 36px auto' }}>
                {[
                  {
                    id: 'weekly', icon: '📅', title: 'Weekly Plan', accent: '#2A4D37', bg: '#EAF2E3', border: '#C8DFC0',
                    desc: 'Same remedies each day (Mon–Fri) + special weekend masks. Perfect for beginners.',
                    details: ['Mon–Fri: Daily AM + PM remedy routine', 'Saturday: Face mask (e.g. Multani mitti)', 'Sunday: Special treatment (e.g. Turmeric mask)', 'Consistent, easy to follow'],
                  },
                  {
                    id: 'monthly', icon: '🗓️', title: 'Monthly Plan', accent: '#7C4DFF', bg: '#F3EFFF', border: '#D4C8FF',
                    desc: 'Remedies rotate every week to prevent skin adaptation. Month-long variety.',
                    details: ['Week 1 → Neem-based remedies', 'Week 2 → Turmeric & honey focus', 'Week 3 → Aloe vera & rose water', 'Week 4 → Sandalwood & saffron'],
                  },
                ].map(plan => (
                  <motion.div key={plan.id} whileHover={{ y: -6 }} onClick={() => setPlanType(plan.id)}
                    style={{ background: 'white', borderRadius: '22px', padding: '28px', cursor: 'pointer', border: planType === plan.id ? `2px solid ${plan.accent}` : '2px solid #F0EDE6', boxShadow: planType === plan.id ? `0 8px 30px ${plan.accent}20` : '0 4px 16px rgba(0,0,0,0.05)', transition: 'all 0.25s ease' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>{plan.icon}</div>
                    <h3 style={{ fontSize: '1.2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, marginBottom: '8px', color: '#1A1C1E' }}>{plan.title}</h3>
                    <p style={{ color: '#5C635B', fontSize: '0.83rem', marginBottom: '16px', lineHeight: 1.55 }}>{plan.desc}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                      {plan.details.map((d, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: plan.accent, flexShrink: 0, marginTop: '6px' }} />
                          <span style={{ fontSize: '0.8rem', color: '#3A3D3A', lineHeight: 1.4 }}>{d}</span>
                        </div>
                      ))}
                    </div>
                    {planType === plan.id && (
                      <div style={{ marginTop: '14px', padding: '8px', borderRadius: '10px', background: plan.bg, textAlign: 'center', fontWeight: 700, fontSize: '0.83rem', color: plan.accent, border: `1px solid ${plan.border}` }}>✓ Selected</div>
                    )}
                  </motion.div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', alignItems: 'center' }}>
                <button onClick={() => setStep(1)} style={{ padding: '13px 26px', borderRadius: '12px', border: '1.5px solid #E0DDD6', color: '#5C635B', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', background: 'white' }}>← Back</button>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={handleConfirm}
                  style={{ padding: '15px 44px', background: 'linear-gradient(135deg, #2A4D37, #3D6B4F)', color: 'white', borderRadius: '99px', fontSize: '1rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '10px', boxShadow: '0 8px 24px rgba(42,77,55,0.25)', cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  Build My Remedy Routine <ArrowRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* STEP 2b: Budget — Product mode only */}
          {step === 2 && selected === 'product' && (
            <motion.div key="budget" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#F3EFFF', borderRadius: '99px', padding: '6px 18px', marginBottom: '14px', border: '1px solid #D4C8FF' }}>
                  <span>🧴</span><span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#7C4DFF', letterSpacing: '1px', textTransform: 'uppercase' }}>Product-Based Mode Selected</span>
                </div>
                <h1 style={{ fontSize: '2.2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '10px' }}>What's Your Skincare Budget?</h1>
                <p style={{ color: '#5C635B', fontSize: '0.95rem' }}>We'll recommend only products within your total budget. You can skip optional steps too.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', maxWidth: '640px', margin: '0 auto 36px auto' }}>
                {BUDGET_OPTIONS.map(opt => (
                  <motion.div key={opt.id} whileHover={{ y: -4 }} onClick={() => setBudget(opt.id)}
                    style={{ background: 'white', borderRadius: '18px', padding: '22px', cursor: 'pointer', border: budget === opt.id ? '2px solid #7C4DFF' : '2px solid #F0EDE6', boxShadow: budget === opt.id ? '0 8px 28px rgba(124,77,255,0.18)' : '0 4px 14px rgba(0,0,0,0.05)', transition: 'all 0.22s ease', display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span style={{ fontSize: '2rem' }}>{opt.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 800, fontSize: '1.05rem', color: '#1A1C1E', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{opt.label}</p>
                      <p style={{ fontSize: '0.8rem', color: '#5C635B', marginTop: '2px' }}>{opt.desc}</p>
                    </div>
                    {budget === opt.id && <Check size={18} color="#7C4DFF" strokeWidth={3} />}
                  </motion.div>
                ))}
              </div>

              <div style={{ background: '#F3EFFF', borderRadius: '14px', padding: '14px 20px', maxWidth: '640px', margin: '0 auto 28px auto', border: '1px solid #D4C8FF' }}>
                <p style={{ fontSize: '0.85rem', color: '#7C4DFF', fontWeight: 600 }}>
                  💡 Your total routine cost will be calculated and shown. Optional steps can be skipped to stay within budget.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', alignItems: 'center' }}>
                <button onClick={() => setStep(1)} style={{ padding: '13px 26px', borderRadius: '12px', border: '1.5px solid #E0DDD6', color: '#5C635B', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', background: 'white' }}>← Back</button>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={handleConfirm}
                  style={{ padding: '15px 44px', background: 'linear-gradient(135deg, #5B21B6, #7C4DFF)', color: 'white', borderRadius: '99px', fontSize: '1rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '10px', boxShadow: '0 8px 24px rgba(124,77,255,0.3)', cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  Build My Product Routine <ArrowRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ApproachSelection;
