import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const QuizIntro = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--bg-cream)', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 20px'
    }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{ 
          background: 'var(--bg-pink)', 
          width: '100px', 
          height: '100px', 
          borderRadius: '30px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          marginBottom: '40px',
          boxShadow: '0 10px 30px rgba(42, 77, 55, 0.2)'
        }}
      >
        <Sparkles size={50} color="white" fill="white" />
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ fontSize: '3.5rem', marginBottom: '20px' }}
      >
        Let's Understand Your Skin Better <span role="img" aria-label="heart">💖</span>
      </motion.h1>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '40px' }}
      >
        Answer a few quick questions so we can build the perfect routine for your skin. 
        It only takes 2 minutes and helps us personalize your results.
      </motion.p>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ width: '100%', maxWidth: '400px', marginBottom: '40px' }}
      >
        <div style={{ height: '8px', width: '100%', background: '#eee', borderRadius: '4px', overflow: 'hidden' }}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '5%' }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ height: '100%', background: 'var(--primary)' }}
          ></motion.div>
        </div>
        <p style={{ marginTop: '10px', fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary)' }}>0% Complete</p>
      </motion.div>

      <motion.button 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={() => navigate('/quiz')}
        style={{
          padding: '20px 60px',
          background: 'var(--primary)',
          color: 'white',
          borderRadius: 'var(--radius-full)',
          fontSize: '1.2rem',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 10px 30px rgba(42, 77, 55, 0.2)'
        }}
      >
        Start Quiz <ArrowRight size={20} />
      </motion.button>
    </div>
  );
};

export default QuizIntro;
