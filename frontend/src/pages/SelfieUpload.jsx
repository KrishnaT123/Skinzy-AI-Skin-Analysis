import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, Image, X, Check, Shield, Loader2, AlertCircle, Sparkles } from 'lucide-react';

const SelfieUpload = ({ userData, setUserData }) => {
  const [preview, setPreview] = useState(null);
  const [rawFile, setRawFile] = useState(null); // keep actual File object for FormData
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const navigate = useNavigate();

  // ─── Gallery Upload ───────────────────────────────────────────────────────
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setRawFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
    setAnalysisResult(null);
    setError(null);
  };

  // ─── Camera ───────────────────────────────────────────────────────────────
  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera API not available. This usually happens if the site is not served over HTTPS or localhost.");
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      streamRef.current = stream;
      setIsCameraActive(true);
      setError(null);
    } catch (err) {
      console.error("Camera error:", err);
      if (err.name === "NotAllowedError") {
        setError("Camera access was denied. Please allow camera permissions in your browser settings.");
      } else if (err.name === "NotFoundError" || err.name === "OverconstrainedError") {
        setError("No usable camera found on your device.");
      } else {
        setError(err.message || "Could not access the camera. Please check browser permissions.");
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    setPreview(dataUrl);
    // Convert dataUrl → Blob → File so we can send it
    canvas.toBlob((blob) => {
      setRawFile(new File([blob], 'selfie.jpg', { type: 'image/jpeg' }));
    }, 'image/jpeg', 0.9);
    stopCamera();
    setAnalysisResult(null);
    setError(null);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  // ─── Optimize Image ──────────────────────────────────────────────────────
  const optimizeImage = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Resize to max 500px for maximum speed (AI only needs 500px to see skin clearly)
          const MAX_SIZE = 500;
          if (width > height && width > MAX_SIZE) {
            height *= MAX_SIZE / width;
            width = MAX_SIZE;
          } else if (height > MAX_SIZE) {
            width *= MAX_SIZE / height;
            height = MAX_SIZE;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Export as compressed JPEG
          canvas.toBlob((blob) => {
            resolve(new File([blob], 'optimized.jpg', { type: 'image/jpeg' }));
          }, 'image/jpeg', 0.7); // 70% quality is perfect for AI but small size
        };
      };
    });
  };

  // ─── Analyze via Backend ──────────────────────────────────────────────────
  const handleAnalyze = async () => {
    if (!rawFile) {
      setError("Image is still processing or wasn't captured correctly. Please try capturing again.");
      return;
    }
    setIsAnalyzing(true);
    setError(null);

    try {
      // 1. Optimize image (shrink for faster upload / processing)
      const optimizedFile = await optimizeImage(rawFile);
      const formData = new FormData();
      formData.append('image', optimizedFile);

      // Extract mode and budget from quizResults if available
      let selectedMode = "product";
      let selectedBudget = null;

      if (userData?.quizResults) {
        const pref = userData.quizResults[5]; // id: 5 -> Preference
        if (pref === "Natural / Ayurvedic") selectedMode = "natural";
        if (pref === "Dermatologist-approved") selectedMode = "dermatologist";
        if (pref === "Commercial products") selectedMode = "product";

        const bgStr = userData.quizResults[11]; // id: 11 -> Budget
        if (bgStr) {
          if (bgStr.includes("200")) selectedBudget = 500;
          if (bgStr.includes("500")) selectedBudget = 1000;
          if (bgStr.includes("1000")) selectedBudget = 2000;
        }
      }

      // VERY IMPORTANT 👇
      formData.append("mode", selectedMode); // natural / product / dermat
      if (selectedBudget) {
        formData.append("budget", selectedBudget); // only for product
      }

      // 2. 60-second timeout so the UI never hangs forever (Gemini Vision can take 20-40s)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000);

      let res;
      try {
        const token = localStorage.getItem('skinzy_token');
        const headers = {};
        if (token) headers['Authorization'] = `Bearer ${token}`;

        res = await fetch('http://localhost:3001/api/analyze', {
          method: 'POST',
          headers,
          body: formData,
          signal: controller.signal,
        });
      } catch (fetchErr) {
        if (fetchErr.name === 'AbortError') {
          throw new Error('⏱ Request timed out (60s). The AI is taking too long to analyze the image.');
        }
        throw new Error('❌ Cannot connect to backend (port 3001). Run: cd backend && node server.js');
      } finally {
        clearTimeout(timeoutId);
      }

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error ${res.status}`);
      }

      const data = await res.json();
      setAnalysisResult(data.analysis);
      setUserData(prev => ({
        ...prev,
        selfie: preview,
        imageAnalysis: data.analysis,
        recommendations: data.recommendations,
        mode: data.mode || selectedMode
      }));
    } catch (err) {
      console.error('Analysis failed:', err);
      setError(err.message || 'Failed to reach the analysis server.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleContinue = () => navigate('/analysis');

  const ScoreBadge = ({ score }) => {
    const color = score >= 75 ? '#4caf7d' : score >= 55 ? '#f5a623' : '#e55';
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: color + '22', border: `1.5px solid ${color}`, borderRadius: '40px', padding: '6px 18px', marginBottom: '20px' }}>
        <Sparkles size={16} color={color} />
        <span style={{ color, fontWeight: 700, fontSize: '1rem' }}>Health Score: {score}/100</span>
      </div>
    );
  };

  const Pill = ({ label, color }) => (
    <span style={{ background: color + '18', color, border: `1px solid ${color}44`, borderRadius: '20px', padding: '4px 14px', fontSize: '0.82rem', fontWeight: 600 }}>
      {label}
    </span>
  );

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ maxWidth: '640px', width: '100%' }}>
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass-card"
          style={{ padding: '40px', textAlign: 'center' }}
        >
          <h2 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>AI Skin Scan</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '36px', lineHeight: 1.6 }}>
            Upload or take a selfie. Our Gemini AI model will analyze your skin in real time.
          </p>

          <AnimatePresence mode="wait">

            {/* ── Camera View ── */}
            {isCameraActive && (
              <motion.div key="camera" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
                <div style={{ position: 'relative', width: '100%', borderRadius: '20px', overflow: 'hidden', background: '#000' }}>
                  <video
                    ref={(el) => {
                      videoRef.current = el;
                      if (el && streamRef.current) {
                        el.srcObject = streamRef.current;
                      }
                    }}
                    autoPlay
                    playsInline
                    style={{ width: '100%', height: '380px', objectFit: 'cover', transform: 'scaleX(-1)' }}
                  />
                  <button onClick={stopCamera}
                    style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(0,0,0,0.55)', color: 'white', padding: '8px', borderRadius: '50%', border: 'none', cursor: 'pointer' }}>
                    <X size={18} />
                  </button>
                </div>
                <canvas ref={canvasRef} style={{ display: 'none' }} />
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={capturePhoto}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '18px', width: '100%', background: 'var(--primary)', color: 'white', borderRadius: '18px', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
                  <Camera size={22} /> Capture Photo
                </motion.button>
              </motion.div>
            )}

            {/* ── No image yet ── */}
            {!isCameraActive && !preview && (
              <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ display: 'grid', gap: '16px' }}>

                {error && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fee', border: '1px solid #fcc', borderRadius: '12px', padding: '12px 16px', color: '#c33', textAlign: 'left' }}>
                    <AlertCircle size={18} /> <span style={{ fontSize: '0.9rem' }}>{error}</span>
                  </div>
                )}

                <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '240px', background: 'var(--bg-peach)', borderRadius: '22px', border: '2px dashed #FFB7C5', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = '#FFB7C5'}>
                  <div style={{ background: 'var(--primary)', color: 'white', padding: '18px', borderRadius: '50%', marginBottom: '14px' }}>
                    <Image size={36} />
                  </div>
                  <p style={{ fontWeight: 700, fontSize: '1.05rem' }}>Choose from Gallery</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>JPG, PNG up to 5MB</p>
                  <input type="file" onChange={handleFileChange} style={{ display: 'none' }} accept="image/*" />
                </label>

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={startCamera}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '18px', background: 'white', borderRadius: '18px', border: '1.5px solid #ddd', fontWeight: 600, cursor: 'pointer', fontSize: '1rem' }}>
                  <Camera size={20} /> Use Camera
                </motion.button>

                <p onClick={handleContinue}
                  style={{ color: 'var(--text-muted)', cursor: 'pointer', textDecoration: 'underline', marginTop: '4px' }}>
                  Skip this step for now
                </p>
              </motion.div>
            )}

            {/* ── Preview + Analyze ── */}
            {!isCameraActive && preview && !analysisResult && (
              <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div style={{ position: 'relative', height: '380px', borderRadius: '20px', overflow: 'hidden', marginBottom: '24px' }}>
                  <img src={preview} alt="Selfie preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button onClick={() => { setPreview(null); setRawFile(null); }}
                    style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(0,0,0,0.55)', color: 'white', padding: '8px', borderRadius: '50%', border: 'none', cursor: 'pointer' }}>
                    <X size={18} />
                  </button>
                  {/* Scanning animation */}
                  <motion.div animate={{ top: ['0%', '100%', '0%'] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                    style={{ position: 'absolute', left: 0, width: '100%', height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,183,197,0.9), transparent)', pointerEvents: 'none' }} />
                </div>

                {error && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fee', border: '1px solid #fcc', borderRadius: '12px', padding: '12px 16px', marginBottom: '16px', color: '#c33' }}>
                    <AlertCircle size={18} /> <span style={{ fontSize: '0.9rem' }}>{error}</span>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px', justifyContent: 'center' }}>
                  <Shield size={15} /> Your image is never stored. Encrypted in transit.
                </div>

                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleAnalyze} disabled={isAnalyzing}
                  style={{ width: '100%', padding: '18px', background: isAnalyzing ? '#aaa' : 'var(--primary)', color: 'white', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '1.05rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', border: 'none', cursor: isAnalyzing ? 'not-allowed' : 'pointer' }}>
                  {isAnalyzing ? (
                    <><Loader2 size={22} style={{ animation: 'spin 1s linear infinite' }} /> Analyzing your skin…</>
                  ) : (
                    <><Sparkles size={22} /> Analyze My Skin with AI</>
                  )}
                </motion.button>
              </motion.div>
            )}

            {/* ── Results Card ── */}
            {analysisResult && (
              <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'left' }}>
                <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                  <ScoreBadge score={analysisResult.overall_health_score} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '20px' }}>
                  {[
                    { label: 'Skin Type', value: analysisResult.skin_type, color: '#6c7fe8' },
                    { label: 'Acne', value: analysisResult.acne, color: '#e87c6c' },
                    { label: 'Pigmentation', value: analysisResult.pigmentation, color: '#c07cdd' },
                  ].map(({ label, value, color }) => (
                    <div key={label} style={{ background: '#f9f6f3', borderRadius: '14px', padding: '14px' }}>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
                      <Pill label={value} color={color} />
                    </div>
                  ))}
                </div>

                {analysisResult.primary_concern && (
                  <div style={{ background: '#fff8f0', border: '1.5px solid #f5cfa0', borderRadius: '14px', padding: '16px', marginBottom: '20px' }}>
                    <p style={{ color: '#b07030', fontWeight: 800, fontSize: '0.75rem', marginBottom: '4px', letterSpacing: '0.05em' }}>PRIMARY CONCERN</p>
                    <p style={{ color: '#6b4c20', fontWeight: 700, fontSize: '1.1rem' }}>{analysisResult.primary_concern}</p>
                  </div>
                )}

                {analysisResult.recommendations?.length > 0 && (
                  <div style={{ marginBottom: '24px' }}>
                    <p style={{ fontWeight: 700, marginBottom: '10px' }}>Personalized Recommendations</p>
                    {analysisResult.recommendations.map((rec, i) => (
                      <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '8px' }}>
                        <Check size={16} color="#4cb89a" style={{ marginTop: '3px', flexShrink: 0 }} />
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>{rec}</p>
                      </div>
                    ))}
                  </div>
                )}

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={handleContinue}
                  style={{ width: '100%', padding: '18px', background: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '1.05rem', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  Continue to Full Analysis <Check size={20} />
                </motion.button>

                <p onClick={() => { setPreview(null); setRawFile(null); setAnalysisResult(null); }}
                  style={{ color: 'var(--text-muted)', cursor: 'pointer', textDecoration: 'underline', marginTop: '16px', textAlign: 'center', fontSize: '0.9rem' }}>
                  Retake / Upload a different photo
                </p>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default SelfieUpload;
