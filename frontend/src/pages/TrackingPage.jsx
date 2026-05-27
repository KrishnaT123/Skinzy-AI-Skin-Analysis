import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, BarChart3, Star, Award, ChevronLeft, Target } from 'lucide-react';

const TrackingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: '#F8F9FA', padding: '40px 60px' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <button 
                onClick={() => navigate('/dashboard')}
                style={{ color: 'var(--primary)', fontWeight: 700, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
                <ChevronLeft size={18} /> Back to Dashboard
            </button>
            <h1 style={{ fontSize: '2.5rem' }}>Skin Analytics</h1>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
             <button style={{ padding: '10px 20px', background: 'white', borderRadius: '12px', border: '1px solid #eee', fontWeight: 600 }}>Weekly</button>
             <button style={{ padding: '10px 20px', background: 'var(--primary)', color: 'white', borderRadius: '12px', border: 'none', fontWeight: 600 }}>Monthly</button>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginBottom: '40px' }}>
            <div className="glass-card" style={{ padding: '30px', background: 'white', textAlign: 'center' }}>
                <div style={{ width: '60px', height: '60px', background: 'var(--bg-peach)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px auto', color: 'var(--primary)' }}>
                    <TrendingUp size={30} />
                </div>
                <h2 style={{ fontSize: '2rem' }}>92%</h2>
                <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Consistency Score</p>
            </div>
            <div className="glass-card" style={{ padding: '30px', background: 'white', textAlign: 'center' }}>
                <div style={{ width: '60px', height: '60px', background: 'var(--bg-sage)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px auto', color: 'var(--secondary)' }}>
                    <Star size={30} />
                </div>
                <h2 style={{ fontSize: '2rem' }}>8.2/10</h2>
                <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Skin Health Rating</p>
            </div>
            <div className="glass-card" style={{ padding: '30px', background: 'white', textAlign: 'center' }}>
                <div style={{ width: '60px', height: '60px', background: 'var(--bg-pink)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px auto', color: 'var(--primary)' }}>
                    <Award size={30} />
                </div>
                <h2 style={{ fontSize: '2rem' }}>14 Days</h2>
                <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Current Streak</p>
            </div>
        </div>

        <div className="glass-card" style={{ padding: '40px', background: 'white', marginBottom: '40px' }}>
            <h3 style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BarChart3 size={20} color="var(--primary)" /> Skin improvement Progress
            </h3>
            <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '20px', padding: '0 20px' }}>
                {[65, 70, 68, 75, 82, 80, 85].map((val, i) => (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                        <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${val}%` }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            style={{ width: '100%', background: i === 6 ? 'var(--primary)' : 'var(--bg-peach)', borderRadius: '10px 10px 0 0' }}
                        />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>W{i+1}</span>
                    </div>
                ))}
            </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            <div className="glass-card" style={{ padding: '30px', background: 'white' }}>
                <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Target size={20} color="var(--primary)" /> Goal Overview
                </h3>
                <div style={{ display: 'grid', gap: '15px' }}>
                    {[
                        { label: 'Reduce Redness', val: '80%' },
                        { label: 'Improve Texture', val: '65%' },
                        { label: 'Hydration Level', val: '92%' }
                    ].map((g, i) => (
                        <div key={i}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600 }}>
                                <span>{g.label}</span>
                                <span>{g.val}</span>
                            </div>
                            <div style={{ height: '8px', background: '#eee', borderRadius: '4px' }}>
                                <div style={{ width: g.val, height: '100%', background: 'var(--secondary)', borderRadius: '4px' }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <motion.div 
                whileHover={{ scale: 1.02 }}
                className="glass-card" 
                style={{ padding: '30px', background: 'var(--text-main)', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}
            >
                <h3 style={{ color: 'white', marginBottom: '10px' }}>Unlock AI Deep Analysis</h3>
                <p style={{ opacity: 0.7, fontSize: '0.9rem', marginBottom: '20px' }}>Get a 40-point skin health breakdown with our premium AI model.</p>
                <button style={{ padding: '15px', background: 'var(--primary)', color: 'white', borderRadius: '10px', border: 'none', fontWeight: 700 }}>Try Premium Free</button>
            </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TrackingPage;
