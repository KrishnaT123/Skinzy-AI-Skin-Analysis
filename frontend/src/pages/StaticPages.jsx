import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

/* ── ABOUT PAGE ── */
export const AboutPage = () => {
  return (
    <div style={{ background: 'var(--bg-cream)', minHeight: '100vh', paddingTop: '80px' }}>
      <Navbar />
      <div className="container" style={{ padding: '80px 0', maxWidth: '800px', textAlign: 'center' }}>
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: '3.5rem', marginBottom: '20px', color: 'var(--text-main)' }}>Our Story</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '40px' }}>
          Skinzy was born out of a simple need: to make expert skincare accessible to everyone. 
          We believe that understanding your skin shouldn't require a medical degree, and 
          building a routine shouldn't break the bank. By combining advanced AI with dermatological 
          expertise, we've created a platform that learns, adapts, and guides you toward your healthiest skin yet.
        </motion.p>
        <div style={{ background: 'white', padding: '40px', borderRadius: 'var(--radius-lg)', border: '1px solid transparent', boxShadow: '0 10px 40px rgba(0,0,0,0.04)' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Our Mission</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
            To demystify skincare through technology. We're committed to providing unbiased, 
            science-backed recommendations that prioritize your skin's health above all else.
          </p>
        </div>
      </div>
    </div>
  );
};

/* ── PRODUCTS PAGE ── */
export const ProductsPage = () => {
  const navigate = useNavigate();
  return (
    <div style={{ background: 'var(--bg-cream)', minHeight: '100vh', paddingTop: '80px' }}>
      <Navbar />
      <div className="container" style={{ padding: '60px 0', maxWidth: '900px', textAlign: 'center' }}>
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: '3.5rem', marginBottom: '20px', color: 'var(--text-main)' }}>The Skinzy Catalog</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '50px' }}>We don't manufacture products. We recommend the best.<br/>Our AI cross-references thousands of active ingredients to find your perfect match.</motion.p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '30px', textAlign: 'left' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ background: '#F3EFFF', padding: '40px', borderRadius: 'var(--radius-lg)', border: '1px solid #D4C8FF' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>🧴</div>
            <h3 style={{ color: '#5B21B6', marginBottom: '10px', fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>Clinical Products</h3>
            <p style={{ color: '#5C635B', marginBottom: '20px', lineHeight: 1.6 }}>Dermatologist-tested cleansers, serums, and actives from trusted medical and cosmetic brands.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ background: '#EAF2E3', padding: '40px', borderRadius: 'var(--radius-lg)', border: '1px solid #C8DFC0' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>🌿</div>
            <h3 style={{ color: '#2A4D37', marginBottom: '10px', fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>Ayurvedic Remedies</h3>
            <p style={{ color: '#5C635B', marginBottom: '20px', lineHeight: 1.6 }}>Natural, fresh, and time-tested organic solutions sourced directly from ancient Ayurvedic texts and holistic practices.</p>
          </motion.div>
        </div>
        
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} onClick={() => navigate('/auth')} style={{ marginTop: '50px', padding: '15px 30px', background: 'var(--primary)', color: 'white', borderRadius: '99px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', border: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          Discover Your Match <ArrowRight size={18} />
        </motion.button>
      </div>
    </div>
  );
};

/* ── FAQ PAGE ── */
export const FaqPage = () => {
  const faqs = [
    { q: "How accurate is the AI skin analysis?", a: "Our AI uses advanced computer vision to carefully detect texture, tone, and active concerns. While it is highly accurate for general cosmetic recommendations, it is not a substitute for a medical diagnosis." },
    { q: "Do I have to buy products directly from you?", a: "No! Skinzy is purely a recommendation engine. We give you a non-biased routine comprising exactly what ingredients and products you need, and you can buy them from your favorite pharmacy or online store." },
    { q: "What's the difference between Product and Ayurvedic modes?", a: "Product mode suggests clinical over-the-counter and pharmaceutical-grade skincare (like vitamin C serums and chemical exfoliants). Ayurvedic mode provides 100% natural, holistic recipes you can typically prepare at home using raw ingredients." },
    { q: "Is Skinzy completely free to use?", a: "The AI analysis, routine tracking, and skin profiling are completely free. You only pay if you explicitly choose to book an in-app consultation with a licensed dermatologist." },
  ];
  
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div style={{ background: 'var(--bg-cream)', minHeight: '100vh', paddingTop: '80px' }}>
      <Navbar />
      <div className="container" style={{ padding: '60px 0', maxWidth: '700px' }}>
        <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: '3rem', marginBottom: '10px', textAlign: 'center', color: 'var(--text-main)' }}>Frequently Asked Questions</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '50px', fontSize: '1.1rem' }}>Everything you need to know about how Skinzy works.</motion.p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {faqs.map((f, i) => (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={i} style={{ background: 'white', borderRadius: '16px', border: '1px solid #EEEEE', boxShadow: '0 4px 14px rgba(0,0,0,0.02)', overflow: 'hidden' }}>
              <button 
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                style={{ width: '100%', padding: '22px', background: 'transparent', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-main)' }}
              >
                {f.q}
                <ChevronDown size={20} style={{ transform: openIdx === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', flexShrink: 0 }} />
              </button>
              {openIdx === i && (
                <div style={{ padding: '0 22px 22px 22px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {f.a}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
