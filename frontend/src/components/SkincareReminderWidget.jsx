import React, { useState, useEffect } from 'react';
import { Bell, BellOff, Clock } from 'lucide-react';
import { saveSkincareSetting, getSkincareSetting, registerSkincareReminders, showToast } from '../utils/notificationHandler';

/**
 * SkincareReminderWidget
 * Compact settings block — drop anywhere (Dashboard, ProfilePage, etc.)
 * Uses exact same inline style patterns as the rest of the app.
 *
 * Props:
 *   accentColor – optional, matches the dashboard theme color
 */
const SkincareReminderWidget = ({ accentColor = '#7C4DFF' }) => {
  const accentBg = `${accentColor}12`;
  const accentBorder = `${accentColor}30`;

  const [enabled, setEnabled] = useState(false);
  const [morningTime, setMorningTime] = useState('07:30');
  const [nightTime, setNightTime] = useState('22:00');
  const [saved, setSaved] = useState(false);

  // Load settings on mount
  useEffect(() => {
    const s = getSkincareSetting();
    if (s) {
      setEnabled(s.enabled ?? false);
      setMorningTime(s.morningTime || '07:30');
      setNightTime(s.nightTime || '22:00');
    }
  }, []);

  const handleSave = () => {
    const settings = { enabled, morningTime, nightTime };
    saveSkincareSetting(settings);
    registerSkincareReminders();
    setSaved(true);
    showToast(
      enabled
        ? `Reminders set! ☀️ ${morningTime} · 🌙 ${nightTime}`
        : 'Skincare reminders turned off.',
      enabled ? 'reminder' : 'info',
      3500
    );
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: '20px 22px',
      border: '1px solid #EEE',
      boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '9px',
            background: accentBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: accentColor,
          }}>
            {enabled ? <Bell size={16} /> : <BellOff size={16} />}
          </div>
          <div>
            <p style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1A1C1E', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Daily Routine Reminders
            </p>
            <p style={{ fontSize: '0.72rem', color: '#8E9B8E' }}>
              Get notified when it&apos;s skincare time
            </p>
          </div>
        </div>

        {/* Toggle */}
        <div
          onClick={() => setEnabled(e => !e)}
          style={{
            width: '44px', height: '24px', borderRadius: '99px',
            background: enabled ? accentColor : '#E0DDD6',
            position: 'relative', cursor: 'pointer',
            transition: 'background 0.2s ease', flexShrink: 0,
          }}
        >
          <div style={{
            position: 'absolute', top: '3px',
            left: enabled ? '23px' : '3px',
            width: '18px', height: '18px', borderRadius: '50%',
            background: 'white',
            boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
            transition: 'left 0.2s ease',
          }} />
        </div>
      </div>

      {/* Time pickers — only visible when enabled */}
      {enabled && (
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {/* Morning */}
          <div style={{ flex: 1, minWidth: '120px' }}>
            <label style={{
              fontSize: '0.68rem', fontWeight: 700, color: '#5C635B',
              textTransform: 'uppercase', letterSpacing: '0.8px',
              display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px',
            }}>
              <span>☀️</span> Morning
            </label>
            <div style={{ position: 'relative' }}>
              <Clock size={13} color="#8E9B8E" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                type="time"
                value={morningTime}
                onChange={e => setMorningTime(e.target.value)}
                style={{
                  width: '100%', padding: '9px 10px 9px 30px',
                  borderRadius: '10px', border: `1.5px solid ${accentBorder}`,
                  background: accentBg, color: '#1A1C1E',
                  fontSize: '0.85rem', fontFamily: 'Plus Jakarta Sans, sans-serif',
                  outline: 'none', cursor: 'pointer',
                }}
              />
            </div>
          </div>

          {/* Night */}
          <div style={{ flex: 1, minWidth: '120px' }}>
            <label style={{
              fontSize: '0.68rem', fontWeight: 700, color: '#5C635B',
              textTransform: 'uppercase', letterSpacing: '0.8px',
              display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px',
            }}>
              <span>🌙</span> Night
            </label>
            <div style={{ position: 'relative' }}>
              <Clock size={13} color="#8E9B8E" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                type="time"
                value={nightTime}
                onChange={e => setNightTime(e.target.value)}
                style={{
                  width: '100%', padding: '9px 10px 9px 30px',
                  borderRadius: '10px', border: `1.5px solid ${accentBorder}`,
                  background: accentBg, color: '#1A1C1E',
                  fontSize: '0.85rem', fontFamily: 'Plus Jakarta Sans, sans-serif',
                  outline: 'none', cursor: 'pointer',
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Save button */}
      <button
        onClick={handleSave}
        style={{
          width: '100%', padding: '10px',
          borderRadius: '10px',
          background: saved ? '#2A4D37' : accentColor,
          color: 'white', fontWeight: 700, fontSize: '0.82rem',
          cursor: 'pointer', border: 'none',
          transition: 'background 0.2s ease',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
        }}
      >
        {saved ? '✅ Saved!' : enabled ? '🔔 Save Reminders' : 'Save Settings'}
      </button>
    </div>
  );
};

export default SkincareReminderWidget;
