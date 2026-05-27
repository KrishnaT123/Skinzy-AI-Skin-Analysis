import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Scan, Database, MousePointer2, CheckCircle2 } from 'lucide-react';
import { analyzeSkin } from '../utils/skinAnalysisEngine';
import { getRoutineRecommendations } from '../utils/skinProductDatabase';
import { fetchAIInsights } from '../utils/aiSkinAnalysis';

const AIAnalysis = ({ userData, setUserData }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const analysisSteps = [
    { label: "Analyzing skin texture", icon: <Scan size={30} /> },
    { label: "Detecting skin type", icon: <Database size={30} /> },
    { label: "Identifying concerns", icon: <Sparkles size={30} /> },
    { label: "Generating personalized routine", icon: <MousePointer2 size={30} /> }
  ];

  useEffect(() => {
    const processData = async () => {
      try {
        const rawQuiz = userData.quizResults || {};
        
        let backendData = null;
        try {
          const formData = new FormData();
          formData.append("quizResults", JSON.stringify(rawQuiz));
          
          if (userData.selfie) {
            const fetchRes = await fetch(userData.selfie);
            const blob = await fetchRes.blob();
            formData.append("image", blob, "selfie.jpg");
          }

          const res = await fetch("http://localhost:3001/api/analyze", {
            method: "POST",
            body: formData,
          });

          if (res.ok) {
            backendData = await res.json();
          }
        } catch (apiErr) {
          console.warn('Backend API unavailable or failed. Using deterministic fallback.', apiErr);
        }

        if (backendData && backendData.analysis) {
             return backendData;
        } else {
             // FALLBACK: Use local deterministic rules if AI/backend fails
             const fallbackProfile = analyzeSkin(rawQuiz);
             return {
                 analysis: {
                     skin_type: fallbackProfile.skinType || "Combination",
                     primary_concern: fallbackProfile.concerns?.[0] || "Acne",
                     sensitivity: fallbackProfile.sensitivityLevel || "Not Sensitive",
                     overall_health_score: fallbackProfile.healthScore || 70,
                     insight: "Your local deterministic skin profile is complete. (AI Backend was unreachable)."
                 },
                 recommendations: {} // routine builder will use its internal fallback map
             };
        }
      } catch (err) {
        console.error('Core processing error:', err);
        return null;
      }
    };
    
    const analysisPromise = processData();
    let localStep = 0;

    const timer = setInterval(() => {
      localStep++;
      if (localStep < analysisSteps.length) {
        setCurrentStep(localStep);
      } else {
        clearInterval(timer);
        analysisPromise.then(backendData => {
            if (backendData && backendData.analysis) {
              setUserData(prevData => ({
                ...prevData,
                profile: {
                    type: backendData.analysis.skin_type,
                    concerns: [backendData.analysis.primary_concern],
                    sensitivity: backendData.analysis.sensitivity || "Not Sensitive",
                    score: backendData.analysis.overall_health_score,
                    insight: backendData.analysis.insight,
                    ingredients: {
                        recommended: backendData.analysis.recommendations || [],
                        avoid: backendData.analysis.avoid_ingredients || []
                    },
                    backendRecommendations: backendData.recommendations // Save multiple modes
                }
              }));
            }
            setTimeout(() => navigate('/results'), 500);
        });
      }
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-cream)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'relative', width: '300px', height: '300px', marginBottom: '60px' }}>
        {/* Animated Scanner Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            border: '2px dashed var(--primary)', 
            borderRadius: '50%',
            opacity: 0.3
          }}
        />
        
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ 
            position: 'absolute', 
            top: '20px', 
            left: '20px', 
            width: '260px', 
            height: '260px', 
            background: 'var(--bg-pink)', 
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 50px rgba(42, 77, 55, 0.3)'
          }}
        >
          {userData.selfie ? (
             <img src={userData.selfie} alt="Selfie" style={{ width: '220px', height: '220px', borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
            <Sparkles size={100} color="white" fill="white" />
          )}
        </motion.div>

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              x: [0, Math.random() * 200 - 100], 
              y: [0, Math.random() * 200 - 100],
              opacity: [0, 1, 0]
            }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            style={{ position: 'absolute', top: '50%', left: '50%', width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '50%' }}
          />
        ))}
      </div>

      <div style={{ textAlign: 'center', minWidth: '400px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '30px' }}>Analyzing your skin profile...</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {analysisSteps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: i <= currentStep ? 1 : 0.3,
                x: 0,
                color: i === currentStep ? 'var(--primary)' : 'var(--text-main)'
              }}
              style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '1.2rem', fontWeight: 600 }}
            >
              <div style={{ position: 'relative' }}>
                {i < currentStep ? (
                  <CheckCircle2 color="var(--secondary)" size={30} />
                ) : (
                  <div style={{ color: i === currentStep ? 'var(--primary)' : '#ddd' }}>{step.icon}</div>
                )}
              </div>
              <span>{step.label}</span>
              {i === currentStep && (
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '20px' }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  style={{ height: '3px', background: 'var(--primary)', marginLeft: '10px' }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIAnalysis;
