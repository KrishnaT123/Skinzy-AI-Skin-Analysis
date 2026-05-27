import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { rehydrateReminders, registerSkincareReminders } from './utils/notificationHandler';

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import QuizIntro from './pages/QuizIntro';
import SkinQuiz from './pages/SkinQuiz';
import SelfieUpload from './pages/SelfieUpload';
import AIAnalysis from './pages/AIAnalysis';
import ResultsPage from './pages/ResultsPage';
import Dashboard from './pages/Dashboard';
import ApproachSelection from './pages/ApproachSelection';
import RoutineBuilder from './pages/RoutineBuilder';
import DermatologistPage from './pages/DermatologistPage';
import CalendarPage from './pages/CalendarPage';
import TrackingPage from './pages/TrackingPage';
import ProfilePage from './pages/ProfilePage';
import ResetPassword from './pages/ResetPassword';
import { AboutPage, ProductsPage, FaqPage } from './pages/StaticPages';

function App() {
  const [userData, setUserData] = useState({
    userId:          null,
    token:           null,
    user:            null,
    quizResults:     {},
    selfie:          null,
    profile:         null,
    imageAnalysis:   null,
    recommendations: null,
    routinePreference: null, // 'natural' | 'product' | 'dermatologist'
    budget:          null,
    planType:        null,   // 'weekly' | 'monthly'
    skippedSteps:    [],
    routine:         null,
    mode:            null,
  });

  // ── Restore session from localStorage on app load ────────────────────────
  useEffect(() => {
    // Re-register any pending reminders from previous sessions
    rehydrateReminders();
    registerSkincareReminders();

    const token = localStorage.getItem('skinzy_token');
    const user  = localStorage.getItem('skinzy_user');
    if (token && user) {
      try {
        const parsedUser = JSON.parse(user);
        setUserData(prev => ({ ...prev, token, userId: parsedUser.id, user: parsedUser }));

        // Fetch latest saved data from backend
        fetch('http://localhost:3001/api/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then(r => r.json())
          .then(data => {
            if (data.savedData) {
              const s = data.savedData;
              const localMode = localStorage.getItem('skinzy_mode');
              setUserData(prev => ({
                ...prev,
                ...(s.quizResults   ? { quizResults: s.quizResults }     : {}),
                ...(s.imageAnalysis ? { imageAnalysis: s.imageAnalysis } : {}),
                ...(s.routine       ? { routine: s.routine }             : {}),
                ...(localMode || s.mode ? { mode: localMode || s.mode }  : {}),
                ...(s.budget        ? { budget: s.budget }               : {}),
              }));
            }
          })
          .catch(() => {}); // Silent fail — token may be expired
      } catch (_) {}
    }
  }, []);

  // ── Logout helper (stored in userData for pages to use) ──────────────────
  const handleLogout = () => {
    localStorage.removeItem('skinzy_token');
    localStorage.removeItem('skinzy_user');
    setUserData({
      userId: null, token: null, user: null,
      quizResults: {}, selfie: null, profile: null,
      imageAnalysis: null, recommendations: null,
      routinePreference: null, budget: null, planType: null,
      skippedSteps: [], routine: null, mode: null,
    });
  };

  const sharedProps = { userData, setUserData };

  return (
    <Router>
      <div className="app-container">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/"              element={<LandingPage />} />
            <Route path="/about"         element={<AboutPage />} />
            <Route path="/products"      element={<ProductsPage />} />
            <Route path="/faq"           element={<FaqPage />} />
            <Route path="/auth"          element={<AuthPage {...sharedProps} />} />
            <Route path="/quiz-intro"    element={<QuizIntro />} />
            <Route path="/quiz"          element={<SkinQuiz {...sharedProps} />} />
            <Route path="/upload"        element={<SelfieUpload {...sharedProps} />} />
            <Route path="/analysis"      element={<AIAnalysis {...sharedProps} />} />
            <Route path="/results"       element={<ResultsPage userData={userData} />} />
            <Route path="/approach"      element={<ApproachSelection {...sharedProps} />} />
            <Route path="/builder"       element={<RoutineBuilder {...sharedProps} />} />
            <Route path="/dermatologist" element={<DermatologistPage userData={userData} />} />
            <Route path="/dermatologist/dashboard" element={<Dashboard {...sharedProps} onLogout={handleLogout} />} />
            <Route path="/dashboard"     element={<Dashboard {...sharedProps} onLogout={handleLogout} />} />
            <Route path="/calendar"      element={<CalendarPage />} />
            <Route path="/tracking"      element={<TrackingPage />} />
            <Route path="/profile"       element={<ProfilePage {...sharedProps} onLogout={handleLogout} />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
