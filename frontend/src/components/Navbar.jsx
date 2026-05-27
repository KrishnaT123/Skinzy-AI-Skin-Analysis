import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 5%',
      zIndex: 1000,
      background: 'rgba(255, 253, 247, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0,0,0,0.05)'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>
        <Sparkles size={28} color="var(--primary)" fill="var(--primary)" />
        Skinzy
      </Link>
      
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
        <Link to="/about" style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-muted)' }}>About</Link>
        <Link to="/products" style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Products</Link>
        <Link to="/faq" style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-muted)' }}>FAQ</Link>
        <button 
          onClick={() => navigate('/auth')}
          style={{
            padding: '10px 24px',
            background: 'var(--primary)',
            color: 'white',
            borderRadius: 'var(--radius-full)',
            fontWeight: 600,
            boxShadow: 'var(--shadow-primary)'
          }}
        >
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
