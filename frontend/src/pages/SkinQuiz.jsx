import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Camera, Sparkles } from 'lucide-react';

/* ── Question bank ── */
const questions = [
  {
    id: 1,
    emoji: '🪞',
    section: 'Skin Type',
    question: 'How does your skin feel 2–3 hours after washing?',
    hint: 'Be honest — no judgement here!',
    type: 'single',
    options: [
      { label: 'Very oily & shiny', icon: '😅', desc: 'Entire face looks greasy' },
      { label: 'Tight & dry', icon: '🌵', desc: 'Feels like it needs moisture' },
      { label: 'Oily T-zone, dry cheeks', icon: '⚖️', desc: 'Mixed all over the face' },
      { label: 'Comfortable & balanced', icon: '😊', desc: 'No major issues' },
      { label: 'Easily irritated / red', icon: '🔥', desc: 'Reacts to products or water' },
    ],
  },
  {
    id: 2,
    emoji: '🎯',
    section: 'Concerns',
    question: 'What are your TOP skin concerns right now?',
    hint: 'Choose all that apply — your routine is built around this!',
    type: 'multi',
    options: [
      { label: 'Acne / Breakouts', icon: '✨' },
      { label: 'Dark spots / Pigmentation', icon: '🌑' },
      { label: 'Tanning', icon: '☀️' },
      { label: 'Dullness', icon: '🌫️' },
      { label: 'Uneven tone', icon: '🎨' },
      { label: 'Dry patches', icon: '🍂' },
      { label: 'Fine lines / Aging', icon: '⏳' },
      { label: 'Open pores', icon: '🕳️' },
      { label: 'Sensitive skin', icon: '🛡️' },
    ],
  },
  {
    id: 3,
    emoji: '🌡️',
    section: 'Sensitivity',
    question: 'How sensitive is your skin?',
    hint: 'This helps us filter out irritating ingredients',
    type: 'single',
    options: [
      { label: 'Very sensitive', icon: '🔴', desc: 'Reacts easily to new products' },
      { label: 'Slightly sensitive', icon: '🟡', desc: 'Occasional mild reaction' },
      { label: 'Not sensitive', icon: '🟢', desc: 'Can handle most products' },
      { label: 'Not sure', icon: '🤔', desc: 'Haven\'t tested much' },
    ],
  },
  {
    id: 4,
    emoji: '🚫',
    section: 'Allergies',
    question: 'Any ingredients you want to avoid?',
    hint: 'We\'ll never recommend these to you',
    type: 'multi',
    options: [
      { label: 'Fragrance', icon: '🌸' },
      { label: 'Alcohol', icon: '🍶' },
      { label: 'Parabens', icon: '⚗️' },
      { label: 'Sulfates', icon: '🧪' },
      { label: 'Essential oils', icon: '💧' },
      { label: 'Retinol', icon: '🧬' },
      { label: 'None — I\'m fine with everything', icon: '✅' },
    ],
  },
  {
    id: 5,
    emoji: '🌿',
    section: 'Preference',
    question: 'What skincare approach do you prefer?',
    hint: 'You can change this later on the approach screen',
    type: 'single',
    options: [
      { label: 'Natural / Ayurvedic', icon: '🌿', desc: 'Plant-based, home remedies, herbs' },
      { label: 'Dermatologist-approved', icon: '🩺', desc: 'Clinical, science-backed formulas' },
      { label: 'Commercial products', icon: '🛍️', desc: 'Popular brands from stores' },
    ],
  },
  {
    id: 6,
    emoji: '☀️',
    section: 'Lifestyle',
    question: 'How much time do you spend outdoors daily?',
    hint: 'UV exposure directly affects your routine',
    type: 'single',
    options: [
      { label: 'Mostly indoors', icon: '🏠', desc: 'Work from home / college' },
      { label: '1–2 hours daily', icon: '🚶', desc: 'Short commute / errands' },
      { label: '3–5 hours daily', icon: '🚴', desc: 'Field work / outdoor activity' },
      { label: 'Mostly outdoors', icon: '🌞', desc: 'Full day in the sun' },
    ],
  },
  {
    id: 7,
    emoji: '🏙️',
    section: 'Lifestyle',
    question: 'How much pollution/dust are you exposed to?',
    hint: 'Urban exposure clogs pores and oxidizes skin',
    type: 'single',
    options: [
      { label: 'Low', icon: '🌲', desc: 'Clean, less polluted area' },
      { label: 'Medium', icon: '🏘️', desc: 'Regular city/town' },
      { label: 'High', icon: '🏗️', desc: 'Traffic, construction, dust' },
    ],
  },
  {
    id: 8,
    emoji: '🌤️',
    section: 'Environment',
    question: 'What\'s your sun exposure level?',
    hint: 'Helps us know how strong your SPF needs to be',
    type: 'single',
    options: [
      { label: 'Rare', icon: '🌙', desc: 'Barely go outside' },
      { label: 'Moderate', icon: '⛅', desc: 'Some daily exposure' },
      { label: 'High — daily travel / field work', icon: '🔆', desc: 'Direct sun for hours' },
    ],
  },
  {
    id: 9,
    emoji: '📅',
    section: 'Routine',
    question: 'How consistent are you with skincare?',
    hint: 'We\'ll keep it realistic for your level',
    type: 'single',
    options: [
      { label: 'Very regular — never miss', icon: '⭐', desc: 'AM & PM every single day' },
      { label: 'I try, but miss sometimes', icon: '😅', desc: 'Most days, not always' },
      { label: 'Just starting out', icon: '🌱', desc: 'First time building a routine' },
      { label: 'Only face wash & cream', icon: '🧴', desc: 'Bare minimum mode' },
    ],
  },
  {
    id: 10,
    emoji: '🪜',
    section: 'Routine',
    question: 'How many steps do you want in your routine?',
    hint: 'We\'ll match complexity to your preference',
    type: 'single',
    options: [
      { label: 'Minimal (2–3 steps)', icon: '✌️', desc: 'Quick & simple — 3 mins max' },
      { label: 'Balanced (4–5 steps)', icon: '👋', desc: 'Good coverage, manageable' },
      { label: 'Full routine (6+ steps)', icon: '🙌', desc: 'I love a detailed routine' },
    ],
  },
  {
    id: 11,
    emoji: '💸',
    section: 'Budget',
    question: 'What\'s your total skincare budget?',
    hint: 'We\'ll only suggest what actually fits your budget',
    type: 'single',
    options: [
      { label: '₹200–₹500', icon: '💚', desc: 'Essentials only, great picks exist!' },
      { label: '₹500–₹1000', icon: '💛', desc: 'Good mid-range routine' },
      { label: '₹1000–₹2000', icon: '🧡', desc: 'Full quality routine' },
      { label: 'No budget limit', icon: '❤️', desc: 'Best-in-class recommendations' },
    ],
  },
  {
    id: 12,
    emoji: '💡',
    section: 'Special Conditions',
    question: 'Does any of this apply to you?',
    hint: 'These factors require specific ingredient choices',
    type: 'multi',
    options: [
      { label: 'Hormonal acne', icon: '🔄' },
      { label: 'PCOS-related acne', icon: '⚕️' },
      { label: 'Frequent tanning', icon: '☀️' },
      { label: 'Beard / razor bumps', icon: '🪒' },
      { label: 'Wear makeup daily', icon: '💄' },
      { label: 'Sweaty / oily due to travel', icon: '🚌' },
      { label: 'None of these', icon: '✅' },
    ],
  },
  {
    id: 13,
    emoji: '🌟',
    section: 'Your Goal',
    question: 'What\'s your #1 skin goal?',
    hint: 'The whole routine will be optimized for this',
    type: 'single',
    options: [
      { label: 'Clear skin', icon: '✨', desc: 'Acne-free, no breakouts' },
      { label: 'Glow & brightness', icon: '🌸', desc: 'Radiant, lit-from-within' },
      { label: 'Hydrated & healthy', icon: '💧', desc: 'Plump, moisture-balanced' },
      { label: 'Even skin tone', icon: '🎯', desc: 'Fade spots, unify tone' },
      { label: 'Calm & sensitive-safe', icon: '🧘', desc: 'Soothe and protect' },
    ],
  },
];

/* ── Motivational messages per section ── */
const SECTION_MSG = {
  'Skin Type': 'Let\'s figure out your skin first 🪞',
  'Concerns': 'Tell us what bothers you most 🎯',
  'Sensitivity': 'Safety first — no irritations 🛡️',
  'Allergies': 'We\'ll keep these far away from your routine 🚫',
  'Preference': 'You\'re in control of your approach 🌿',
  'Lifestyle': 'Lifestyle shapes your skin 🌍',
  'Environment': 'Your environment = your skin\'s environment ☀️',
  'Routine': 'Building a routine that actually fits you 📅',
  'Budget': 'Great skin doesn\'t need to be expensive 💸',
  'Special Conditions': 'Almost done — just a few specifics 💡',
  'Your Goal': 'Last one! What\'s the dream? 🌟',
};

/* ── Tiny confetti ── */
const Confetti = () => {
  const pieces = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    color: ['#2A4D37', '#7C4DFF', '#D4A373', '#F5BFB0', '#A8D8B9'][i % 5],
    size: 6 + Math.random() * 8,
  }));
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 999 }}>
      {pieces.map(p => (
        <motion.div key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', opacity: 0, rotate: 360 }}
          transition={{ duration: 1.8 + p.delay, delay: p.delay, ease: 'easeIn' }}
          style={{ position: 'absolute', top: 0, width: p.size, height: p.size, borderRadius: '2px', background: p.color }}
        />
      ))}
    </div>
  );
};

/* ── Section color map ── */
const SECTION_COLORS = {
  'Skin Type':           { bg: '#FBF5F0', accent: '#C17A50', light: '#F5E6D8', pill: '#EDD5BE' },
  'Concerns':            { bg: '#F5F0FF', accent: '#7C4DFF', light: '#EDE6FF', pill: '#DDD0FF' },
  'Sensitivity':         { bg: '#FFF0F3', accent: '#E11D48', light: '#FFE4EA', pill: '#FFCDD7' },
  'Allergies':           { bg: '#F0FBF5', accent: '#2A8A5A', light: '#DCFAEC', pill: '#C1F0D4' },
  'Preference':          { bg: '#F1FBF2', accent: '#2A4D37', light: '#D9F0E0', pill: '#C4E8CE' },
  'Lifestyle':           { bg: '#FFFBF0', accent: '#C19A00', light: '#FFF3CC', pill: '#FFE999' },
  'Environment':         { bg: '#F0F7FF', accent: '#0369A1', light: '#DDEEFF', pill: '#BAE0FF' },
  'Routine':             { bg: '#FDF5FF', accent: '#9333EA', light: '#F3E0FF', pill: '#E5C8FF' },
  'Budget':              { bg: '#F5FFF7', accent: '#16A34A', light: '#DCFFDE', pill: '#C1F7C4' },
  'Special Conditions':  { bg: '#FFFFF0', accent: '#B45309', light: '#FFF9CC', pill: '#FDEEA0' },
  'Your Goal':           { bg: '#FFF8F0', accent: '#D97706', light: '#FFEBD0', pill: '#FFDBB0' },
};

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
const SkinQuiz = ({ setUserData }) => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showConfetti, setShowConfetti] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const navigate = useNavigate();

  const q = questions[current];
  const total = questions.length;
  const progress = ((current + 1) / total) * 100;
  const colors = SECTION_COLORS[q.section] || { bg: '#FBF9F4', accent: '#2A4D37', light: '#EAF2E3', pill: '#C8DFC0' };

  const isSelected = (label) => {
    if (q.type === 'single') return answers[q.id] === label;
    return (answers[q.id] || []).includes(label);
  };

  const multiCount = q.type === 'multi' ? (answers[q.id] || []).length : 0;

  // "None" option labels in multi-select questions
  const NONE_LABELS = ["None — I'm fine with everything", "None of these"];

  const handleSelect = (opt) => {
    if (q.type === 'single') {
      const updated = { ...answers, [q.id]: opt.label };
      setAnswers(updated);
      setTimeout(() => goNext(updated), 280);
    } else {
      const cur = answers[q.id] || [];
      const isNone = NONE_LABELS.includes(opt.label);

      let next;
      if (isNone) {
        // Selecting "None" → keep ONLY "None" (deselect everything else)
        next = cur.includes(opt.label) ? [] : [opt.label];
      } else {
        // Selecting a real option → remove any "None" from selection first
        const withoutNone = cur.filter(a => !NONE_LABELS.includes(a));
        next = withoutNone.includes(opt.label)
          ? withoutNone.filter(a => a !== opt.label)
          : [...withoutNone, opt.label];
      }
      setAnswers({ ...answers, [q.id]: next });
    }
  };

  const goNext = async (overrideAnswers) => {
    const ans = overrideAnswers || answers;
    setDirection(1);
    if (current < total - 1) {
      setCurrent(c => c + 1);
    } else {
      setShowConfetti(true);
      setUserData(prev => ({ ...prev, quizResults: ans }));

      const token = localStorage.getItem('skinzy_token');
      if (token) {
        try {
          await fetch('http://localhost:3001/api/save-quiz', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ answers: ans })
          });
        } catch (err) {
          console.error(err);
        }
      }

      setTimeout(() => navigate('/upload'), 1400);
    }
  };

  const goBack = () => {
    setDirection(-1);
    if (current > 0) setCurrent(c => c - 1);
    else navigate('/quiz-intro');
  };

  const canContinue = q.type === 'multi' ? multiCount > 0 : !!answers[q.id];

  /* Layout: use 2-col grid for questions with ≤4 options, else flexible */
  const optionCount = q.options.length;
  const gridCols = optionCount <= 4 ? '1fr' : 'repeat(auto-fit, minmax(220px, 1fr))';
  const useIconCard = optionCount <= 4;

  const variants = {
    enter: (d) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <div style={{ minHeight: '100vh', background: colors.bg, transition: 'background 0.4s ease', display: 'flex', flexDirection: 'column' }}>
      {showConfetti && <Confetti />}

      {/* ── Top bar ── */}
      <div style={{ padding: '20px 28px 0 28px', display: 'flex', alignItems: 'center', gap: '18px', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={goBack}
          style={{ width: '40px', height: '40px', borderRadius: '12px', border: `1.5px solid ${colors.light}`, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <ArrowLeft size={17} color={colors.accent} />
        </motion.button>

        {/* Progress bar */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '7px' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: colors.accent, letterSpacing: '1.5px', textTransform: 'uppercase' }}>{q.section}</span>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: colors.accent, opacity: 0.7 }}>{current + 1} / {total}</span>
          </div>
          <div style={{ height: '6px', background: colors.light, borderRadius: '99px', overflow: 'hidden' }}>
            <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{ height: '100%', borderRadius: '99px', background: `linear-gradient(90deg, ${colors.accent}, ${colors.accent}99)` }} />
          </div>
        </div>

        {/* Step dots (compact overview) */}
        <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
          {questions.map((_, i) => (
            <div key={i} style={{ width: i === current ? '20px' : '6px', height: '6px', borderRadius: '99px', background: i < current ? colors.accent : i === current ? colors.accent : colors.pill, transition: 'all 0.3s ease', opacity: i < current ? 0.5 : 1 }} />
          ))}
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '28px 20px 32px 20px', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={current} custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}>

            {/* Section pill + emoji */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <span style={{ fontSize: '2rem' }}>{q.emoji}</span>
              <span style={{ padding: '5px 16px', background: colors.pill, borderRadius: '99px', fontSize: '0.72rem', fontWeight: 800, color: colors.accent, letterSpacing: '1px', textTransform: 'uppercase' }}>
                {SECTION_MSG[q.section]}
              </span>
            </div>

            {/* Question */}
            <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '8px', lineHeight: 1.25 }}>
              {q.question}
            </h2>
            <p style={{ color: '#8E9B8E', fontSize: '0.88rem', marginBottom: '26px', fontStyle: 'italic' }}>💬 {q.hint}</p>

            {/* Multi-select badge */}
            {q.type === 'multi' && (
              <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ padding: '5px 14px', borderRadius: '99px', background: multiCount > 0 ? colors.accent : colors.light, color: multiCount > 0 ? 'white' : colors.accent, fontSize: '0.8rem', fontWeight: 700, transition: 'all 0.2s ease' }}>
                  {multiCount === 0 ? 'Select all that apply' : `${multiCount} selected ✓`}
                </span>
              </div>
            )}

            {/* Options grid */}
            <div style={{ display: 'grid', gridTemplateColumns: useIconCard ? '1fr' : gridCols, gap: useIconCard ? '10px' : '10px' }}>
              {q.options.map((opt, i) => {
                const sel = isSelected(opt.label);
                return (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.015, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSelect(opt)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '14px',
                      padding: useIconCard ? '16px 20px' : '13px 16px',
                      background: sel ? colors.accent : 'white',
                      borderRadius: useIconCard ? '16px' : '13px',
                      border: `2px solid ${sel ? colors.accent : colors.light}`,
                      cursor: 'pointer', textAlign: 'left', width: '100%',
                      boxShadow: sel ? `0 6px 20px ${colors.accent}30` : '0 2px 10px rgba(0,0,0,0.04)',
                      transition: 'all 0.18s ease',
                    }}
                  >
                    {opt.icon && (
                      <span style={{ fontSize: useIconCard ? '1.6rem' : '1.2rem', flexShrink: 0,
                        width: useIconCard ? '44px' : '34px', height: useIconCard ? '44px' : '34px',
                        background: sel ? 'rgba(255,255,255,0.18)' : colors.light,
                        borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.18s ease',
                      }}>{opt.icon}</span>
                    )}
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 700, fontSize: useIconCard ? '0.95rem' : '0.88rem', color: sel ? 'white' : '#1A1C1E', fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: opt.desc ? '2px' : 0 }}>
                        {opt.label}
                      </p>
                      {opt.desc && (
                        <p style={{ fontSize: '0.78rem', color: sel ? 'rgba(255,255,255,0.75)' : '#8E9B8E' }}>{opt.desc}</p>
                      )}
                    </div>
                    <motion.div animate={{ scale: sel ? 1 : 0.7, opacity: sel ? 1 : 0 }} transition={{ duration: 0.18 }}
                      style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Check size={13} color="white" strokeWidth={3} />
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>

            {/* Continue button for multi */}
            {q.type === 'multi' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', display: 'flex', justifyContent: 'center' }}>
                <motion.button whileHover={{ scale: canContinue ? 1.04 : 1 }} whileTap={{ scale: canContinue ? 0.97 : 1 }}
                  onClick={() => canContinue && goNext()}
                  style={{
                    padding: '14px 44px', borderRadius: '99px', fontWeight: 700, fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', gap: '9px',
                    background: canContinue ? `linear-gradient(135deg, ${colors.accent}, ${colors.accent}bb)` : colors.light,
                    color: canContinue ? 'white' : colors.accent,
                    cursor: canContinue ? 'pointer' : 'not-allowed',
                    boxShadow: canContinue ? `0 8px 24px ${colors.accent}30` : 'none',
                    transition: 'all 0.2s ease',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                  }}>
                  {canContinue ? <><Sparkles size={16} /> {current === total - 1 ? 'Finish Quiz' : 'Continue'} <ArrowRight size={16} /></> : 'Select at least one option →'}
                </motion.button>
              </motion.div>
            )}

            {/* Skip hint for single */}
            {q.type === 'single' && (
              <p style={{ textAlign: 'center', color: '#C0C4BE', fontSize: '0.78rem', marginTop: '16px' }}>
                Tap any option to continue automatically
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Floating bottom motivator ── */}
      <div style={{ padding: '0 28px 24px 28px', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: colors.accent, opacity: 0.6 }} />
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: colors.accent, opacity: 0.7 }}>
              {Math.round(progress)}% complete
            </p>
          </div>
          <p style={{ fontSize: '0.75rem', color: '#8E9B8E' }}>
            {total - current - 1 === 0 ? '🎉 Last question!' : `${total - current - 1} left`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SkinQuiz;
