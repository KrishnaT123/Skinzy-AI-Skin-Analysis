import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sun, Moon, Sparkles, CheckCircle2 } from 'lucide-react';

const CalendarPage = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const navigate = useNavigate();

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Mock data for completed routines
  const completedDays = [1, 2, 4, 5, 8, 9, 10, 11, 12];

  return (
    <div style={{ minHeight: '100vh', background: '#F8F9FA', padding: '40px 60px' }}>
      <div className="container" style={{ maxWidth: '1100px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <button 
                onClick={() => navigate('/dashboard')}
                style={{ color: 'var(--primary)', fontWeight: 700, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
                <ChevronLeft size={18} /> Back to Dashboard
            </button>
            <h1 style={{ fontSize: '2.5rem' }}>Skincare Calendar</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: 'white', padding: '10px 20px', borderRadius: '15px' }}>
            <ChevronLeft size={20} style={{ cursor: 'pointer' }} />
            <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>March 2026</span>
            <ChevronRight size={20} style={{ cursor: 'pointer' }} />
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
            {/* Calendar Grid */}
            <div className="glass-card" style={{ padding: '30px', background: 'white' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', marginBottom: '20px' }}>
                    {days.map(d => (
                        <div key={d} style={{ textAlign: 'center', fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem' }}>{d}</div>
                    ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px' }}>
                    {[...Array(31)].map((_, i) => {
                        const day = i + 1;
                        const isCompleted = completedDays.includes(day);
                        return (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                style={{ 
                                    height: '100px', 
                                    border: '1px solid #f0f0f0', 
                                    borderRadius: '12px', 
                                    padding: '10px',
                                    background: isCompleted ? 'var(--bg-sage)' : 'white',
                                    position: 'relative'
                                }}
                            >
                                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: isCompleted ? 'var(--secondary)' : 'var(--text-main)' }}>{day}</span>
                                {isCompleted && (
                                    <div style={{ position: 'absolute', bottom: '10px', right: '10px', display: 'flex', gap: '5px' }}>
                                        <div style={{ padding: '4px', background: 'var(--secondary)', borderRadius: '50%', color: 'white' }}>
                                            <Sun size={10} fill="white" />
                                        </div>
                                        <div style={{ padding: '4px', background: 'var(--primary)', borderRadius: '50%', color: 'white' }}>
                                            <Moon size={10} fill="white" />
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Daily Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="glass-card" style={{ padding: '30px', background: 'white' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                        <Sun size={20} color="var(--primary)" /> Morning Tasks
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {['Cleanser', 'Toner', 'Vitamin C', 'SPF'].map((t, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ width: '20px', height: '20px', border: '2px solid var(--primary)', borderRadius: '6px' }}></div>
                                <span style={{ fontWeight: 500 }}>{t}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '30px', background: 'white' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                        <Moon size={20} color="var(--primary)" /> Night Tasks
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {['Double Cleanse', 'Eye Cream', 'Retinol', 'Moisturizer'].map((t, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ width: '20px', height: '20px', border: '2px solid var(--secondary)', borderRadius: '6px' }}></div>
                                <span style={{ fontWeight: 500 }}>{t}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '30px', background: 'var(--bg-peach)', border: 'none', textAlign: 'center' }}>
                    <Sparkles size={30} color="var(--primary)" style={{ marginBottom: '15px' }} />
                    <h4 style={{ marginBottom: '10px' }}>Weekly Treatment</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '15px' }}>Tonight's session: Chemical Peel (2% BHA)</p>
                    <button style={{ width: '100%', padding: '12px', background: 'var(--primary)', color: 'white', borderRadius: '10px', fontWeight: 700 }}>Mark as Done</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
