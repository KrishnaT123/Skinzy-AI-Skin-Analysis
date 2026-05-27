import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, Calendar, ShieldCheck, Heart, ArrowRight, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import heroImg from '../assets/hero.png';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    { icon: <Brain size={32} />, title: "AI Skin Analysis", desc: "Advanced computer vision to detect texture, type, and concerns." },
    { icon: <Heart size={32} />, title: "Personalized Routine", desc: "Tailored product recommendations based on your unique profile." },
    { icon: <Calendar size={32} />, title: "Smart Skincare Calendar", desc: "Never miss a step with our intelligent tracking system." },
    { icon: <ShieldCheck size={32} />, title: "Dermatologist-backed", desc: "Scientific approach to skincare for proven results." },
  ];

  return (
    <div style={{ background: 'var(--bg-cream)', minHeight: '100vh', paddingTop: '80px' }}>
      <Navbar />
      
      {/* Hero Section */}
      <section className="container" style={{ display: 'flex', alignItems: 'center', minHeight: '85vh', gap: '60px', padding: '40px 0' }}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1 }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ color: 'var(--primary)', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem' }}
          >
            The Future of Skin Wellness
          </motion.span>
          <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, margin: '20px 0', color: 'var(--text-main)' }}>
            AI That <span style={{ color: 'var(--primary)' }}>Understands</span> Your Skin
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '500px' }}>
            Discover your personalized skincare routine in minutes using advanced AI analysis and dermatologist-backed logic.
          </p>
          <button 
            onClick={() => navigate('/auth')}
            style={{
              padding: '18px 40px',
              background: 'var(--primary)',
              color: 'white',
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: 'var(--shadow-primary)',
              transition: 'var(--transition-smooth)'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Start Skin Analysis <ArrowRight size={20} />
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ flex: 1, position: 'relative' }}
        >
          <div style={{ 
            position: 'absolute', 
            top: '-20px', 
            left: '-20px', 
            width: '100%', 
            height: '100%', 
            background: 'var(--bg-peach)', 
            borderRadius: 'var(--radius-lg)',
            zIndex: -1
          }}></div>
          <img src={heroImg} alt="Skinzy Serum" style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-medium)' }} />
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="glass-card" 
            style={{ position: 'absolute', bottom: '40px', left: '-40px', padding: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}
          >
            <div style={{ background: 'var(--bg-sage)', padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Brain size={24} color="var(--primary)" />
            </div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>AI Skin Analysis</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Personalized Routine</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section style={{ background: 'white', padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '20px' }}>Why Choose Skinzy?</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>We combine advanced technology with skincare science to give you the results you deserve.</p>
          </div>
          <div className="grid-auto">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass-card"
                style={{ padding: '40px', textAlign: 'center' }}
              >
                <div style={{ color: 'var(--primary)', marginBottom: '20px', display: 'inline-block' }}>{f.icon}</div>
                <h3 style={{ marginBottom: '15px' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '100px 0', background: 'var(--bg-peach)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '3rem' }}>How It Works</h2>
          </div>
          <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { num: "01", title: "Take Skin Quiz", desc: "Tell us about your lifestyle and habits." },
              { num: "02", title: "Upload Selfie", desc: "Let our AI analyze your skin texture." },
              { num: "03", title: "AI Analysis", desc: "We process data from quiz and photo." },
              { num: "04", title: "Get Routine", desc: "Personalized daily and weekly steps." },
            ].map((step, i) => (
              <div key={i} style={{ width: '250px', textAlign: 'center' }}>
                <span style={{ fontSize: '4rem', fontWeight: 800, opacity: 0.1, color: 'var(--text-main)', display: 'block' }}>{step.num}</span>
                <h4 style={{ margin: '15px 0' }}>{step.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '80px 0', background: '#2D3436', color: 'white' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '40px' }}>
          <div>
            <h3 style={{ color: 'white', marginBottom: '20px' }}>Skinzy.</h3>
            <p style={{ opacity: 0.6, maxWidth: '300px' }}>Revolutionizing skincare with artificial intelligence.</p>
          </div>
          <div style={{ display: 'flex', gap: '80px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <p style={{ fontWeight: 700 }}>Company</p>
              <a style={{ opacity: 0.6 }}>About</a>
              <a style={{ opacity: 0.6 }}>Careers</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <p style={{ fontWeight: 700 }}>Support</p>
              <a style={{ opacity: 0.6 }}>FAQ</a>
              <a style={{ opacity: 0.6 }}>Contact</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <p style={{ fontWeight: 700 }}>Legal</p>
              <a style={{ opacity: 0.6 }}>Privacy</a>
              <a style={{ opacity: 0.6 }}>Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
