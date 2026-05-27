import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, ChevronDown } from 'lucide-react';

/**
 * ProfileDropdown
 * Props:
 *   userData   – the global userData object (token + user fields)
 *   onLogout   – function to call on logout
 *   accentColor – optional: '#7C4DFF' | '#2A4D37' | '#0369A1' (matches dashboard theme)
 */
const ProfileDropdown = ({ userData, onLogout, accentColor = '#7C4DFF' }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  const isLoggedIn = !!(userData?.token && userData?.user);
  const user = userData?.user;

  // Initials from name
  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  // Close when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (!isLoggedIn) {
    return (
      <button
        onClick={() => navigate('/auth')}
        style={{
          padding: '7px 16px',
          borderRadius: '9px',
          border: `1.5px solid ${accentColor}40`,
          background: `${accentColor}12`,
          color: accentColor,
          fontSize: '0.8rem',
          fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
        }}
      >
        Login
      </button>
    );
  }

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {/* Avatar trigger */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          padding: '5px 10px 5px 5px',
          borderRadius: '99px',
          border: `1.5px solid ${accentColor}30`,
          background: open ? `${accentColor}12` : 'white',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}
      >
        {/* Avatar circle with initials */}
        <div style={{
          width: '30px',
          height: '30px',
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${accentColor}, ${accentColor}BB)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '0.7rem',
          fontWeight: 800,
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          flexShrink: 0,
          letterSpacing: '0.5px',
        }}>
          {initials}
        </div>
        <span style={{
          fontSize: '0.8rem',
          fontWeight: 700,
          color: '#1A1C1E',
          maxWidth: '90px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
        }}>
          {user?.name?.split(' ')[0] || 'You'}
        </span>
        <ChevronDown
          size={13}
          color="#5C635B"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
          }}
        />
      </button>

      {/* Dropdown panel */}
      {open && (
        <div style={{
          position: 'absolute',
          right: 0,
          top: 'calc(100% + 8px)',
          width: '200px',
          background: 'white',
          borderRadius: '14px',
          border: '1px solid #EEEEE',
          boxShadow: '0 12px 36px rgba(0,0,0,0.12)',
          overflow: 'hidden',
          zIndex: 999,
          animation: 'fadeInDown 0.15s ease',
        }}>
          {/* User info header */}
          <div style={{
            padding: '14px 16px 10px 16px',
            borderBottom: '1px solid #F4F2ED',
          }}>
            <p style={{
              fontSize: '0.82rem',
              fontWeight: 800,
              color: '#1A1C1E',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              marginBottom: '2px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {user?.name}
            </p>
            <p style={{
              fontSize: '0.72rem',
              color: '#8E9B8E',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {user?.email}
            </p>
          </div>

          {/* Menu items */}
          <div style={{ padding: '6px' }}>
            <DropdownItem
              icon={<User size={14} />}
              label="View Profile"
              onClick={() => { setOpen(false); navigate('/profile'); }}
              accentColor={accentColor}
            />
            <DropdownItem
              icon={<span style={{ fontSize: '0.85rem' }}>✏️</span>}
              label="Edit Profile"
              onClick={() => { setOpen(false); navigate('/profile?edit=1'); }}
              accentColor={accentColor}
            />
          </div>

          {/* Logout */}
          <div style={{ padding: '6px', paddingTop: 0, borderTop: '1px solid #F4F2ED' }}>
            <DropdownItem
              icon={<LogOut size={14} />}
              label="Logout"
              onClick={() => {
                setOpen(false);
                if (onLogout) onLogout();
                navigate('/');
              }}
              danger
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

const DropdownItem = ({ icon, label, onClick, danger, accentColor }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: '9px',
        padding: '9px 11px',
        borderRadius: '9px',
        background: hovered
          ? danger ? '#FFF0F0' : `${accentColor || '#7C4DFF'}10`
          : 'transparent',
        color: danger ? '#C0392B' : hovered ? (accentColor || '#7C4DFF') : '#1A1C1E',
        fontSize: '0.82rem',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.12s ease',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        textAlign: 'left',
      }}
    >
      <span style={{ opacity: 0.7, display: 'flex', alignItems: 'center' }}>{icon}</span>
      {label}
    </button>
  );
};

export default ProfileDropdown;
