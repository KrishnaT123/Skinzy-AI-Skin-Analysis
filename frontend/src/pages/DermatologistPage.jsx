import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, Phone, Video, Calendar, Clock, ArrowLeft, Check, X, Award, Users } from 'lucide-react';
import { showToast, scheduleAppointmentReminder } from '../utils/notificationHandler';

/* ── Indore Dermatologists Data ── */
const DOCTORS = [
  {
    id: 1,
    name: 'Dr. Priya Sharma',
    clinic: 'Glow Skin Clinic',
    hospital: 'Apollo Hospital, Indore',
    experience: 14,
    rating: 4.9,
    reviews: 312,
    location: 'Vijay Nagar, Indore',
    specialties: ['Acne Treatment', 'Pigmentation', 'Anti-Aging'],
    fee: { online: 500, offline: 800 },
    available: ['Mon', 'Wed', 'Fri', 'Sat'],
    slots: ['10:00 AM', '11:00 AM', '2:00 PM', '4:00 PM', '5:30 PM'],
    avatar: '👩‍⚕️',
    badge: 'Top Rated',
    badgeColor: '#2A4D37',
    badgeBg: '#EAF2E3',
  },
  {
    id: 2,
    name: 'Dr. Rahul Mehta',
    clinic: 'DermaCare Centre',
    hospital: 'Bombay Hospital, Indore',
    experience: 9,
    rating: 4.7,
    reviews: 186,
    location: 'MG Road, Indore',
    specialties: ['Acne Scars', 'Laser Therapy', 'Eczema'],
    fee: { online: 400, offline: 700 },
    available: ['Tue', 'Thu', 'Sat', 'Sun'],
    slots: ['9:00 AM', '11:30 AM', '3:00 PM', '5:00 PM'],
    avatar: '👨‍⚕️',
    badge: 'Most Experienced',
    badgeColor: '#7C4DFF',
    badgeBg: '#F3EFFF',
  },
  {
    id: 3,
    name: 'Dr. Anjali Verma',
    clinic: 'Skin & You Clinic',
    hospital: 'Choithram Hospital, Indore',
    experience: 11,
    rating: 4.8,
    reviews: 247,
    location: 'Palasia, Indore',
    specialties: ['Sensitive Skin', 'PCOS Acne', 'Chemical Peels'],
    fee: { online: 450, offline: 750 },
    available: ['Mon', 'Tue', 'Thu', 'Sat'],
    slots: ['10:30 AM', '12:00 PM', '3:30 PM', '6:00 PM'],
    avatar: '👩‍⚕️',
    badge: 'PCOS Specialist',
    badgeColor: '#B45309',
    badgeBg: '#FFF8EE',
  },
  {
    id: 4,
    name: 'Dr. Sanjay Patidar',
    clinic: 'ClearSkin Dermatology',
    hospital: 'Medanta Hospital, Indore',
    experience: 17,
    rating: 4.6,
    reviews: 421,
    location: 'Scheme 54, Indore',
    specialties: ['Vitiligo', 'Psoriasis', 'Hair Loss'],
    fee: { online: 600, offline: 1000 },
    available: ['Mon', 'Wed', 'Fri'],
    slots: ['9:30 AM', '11:00 AM', '2:30 PM', '4:30 PM'],
    avatar: '👨‍⚕️',
    badge: 'Senior Dermatologist',
    badgeColor: '#0369A1',
    badgeBg: '#E0F2FE',
  },
];

/* ── Star Rating ── */
const StarRating = ({ rating }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
    {[1, 2, 3, 4, 5].map(i => (
      <Star key={i} size={13} color={i <= Math.round(rating) ? '#F59E0B' : '#E5E7EB'} fill={i <= Math.round(rating) ? '#F59E0B' : '#E5E7EB'} />
    ))}
    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1A1C1E', marginLeft: '2px' }}>{rating}</span>
  </div>
);

/* ── Booking Modal ── */
const BookingModal = ({ doctor, onClose, onConfirm }) => {
  const [mode, setMode] = useState('online');
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();

  const handleBook = async () => {
    if (!selectedDay || !selectedSlot) return;

    try {
      const today = new Date();
      const dayMap = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
      const targetDay = dayMap[selectedDay];
      const apptDate = new Date(today);
      // Move to next occurrence of that weekday
      const diff = (targetDay - today.getDay() + 7) % 7 || 7;
      apptDate.setDate(today.getDate() + diff);
      // Parse time slot like "10:00 AM"
      const timeParts = selectedSlot.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (timeParts) {
        let h = parseInt(timeParts[1]);
        const m = parseInt(timeParts[2]);
        const ampm = timeParts[3].toUpperCase();
        if (ampm === 'PM' && h !== 12) h += 12;
        if (ampm === 'AM' && h === 12) h = 0;
        apptDate.setHours(h, m, 0, 0);
      }

      // ── API request to save in database ──────────────────────────────────
      const token = localStorage.getItem('skinzy_token');
      if (token) {
        await fetch('http://localhost:3001/api/appointments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            doctor_name: doctor.name,
            clinic: doctor.clinic,
            appointment_date: apptDate.toISOString(),
            mode
          })
        });
      }

      // Optimistically update localStorage
      const existing = JSON.parse(localStorage.getItem('skinzy_appointments') || '[]');
      existing.push({
        id: Date.now(), // temp id
        doctor_name: doctor.name,
        clinic: doctor.clinic,
        appointment_date: apptDate.toISOString(),
        mode
      });
      localStorage.setItem('skinzy_appointments', JSON.stringify(existing));

      setConfirmed(true);

      // ── Toast notification ───────────────────────────────────────────────
      showToast(
        `Your appointment with ${doctor.name} has been successfully booked! ✅`,
        'success',
        5000
      );

      // ── Schedule 30-min reminder ─────────────────────────────────────────
      scheduleAppointmentReminder({
        appointmentId: `${doctor.id}-${selectedDay}-${selectedSlot}`,
        doctorName: doctor.name,
        dateTimeStr: `${selectedDay} at ${selectedSlot}`,
        appointmentDate: apptDate,
        minutesBefore: 30,
      });
    } catch (_) { /* silently skip if date parsing fails */ }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.48)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        style={{ background: 'white', borderRadius: '24px', padding: '36px', maxWidth: '520px', width: '100%', maxHeight: '85vh', overflowY: 'auto', boxShadow: '0 24px 64px rgba(0,0,0,0.2)' }}>

        {confirmed ? (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: '#EAF2E3', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto', border: '2px solid #C8DFC0' }}>
              <Check size={36} color="#2A4D37" strokeWidth={2.5} />
            </div>
            <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#1A1C1E', marginBottom: '10px' }}>Appointment Booked!</h2>
            <p style={{ color: '#5C635B', marginBottom: '6px' }}><strong>{doctor.name}</strong> · {mode === 'online' ? 'Online Consultation' : 'Clinic Visit'}</p>
            <p style={{ color: '#5C635B', marginBottom: '20px' }}>{selectedDay} at {selectedSlot}</p>
            <div style={{ padding: '14px', background: '#E0F2FE', borderRadius: '12px', marginBottom: '20px', border: '1px solid #BAE6FD' }}>
              <p style={{ fontSize: '0.85rem', color: '#0369A1', fontWeight: 600 }}>
                {mode === 'online' ? '📧 A Google Meet link will be sent to your email.' : '📍 Visit ' + doctor.clinic + ', ' + doctor.location}
              </p>
            </div>
            <button 
              onClick={() => {
                onClose();
                navigate("/dermatologist/dashboard", { replace: true, state: { justBooked: true } });
              }} 
              style={{ padding: '13px 36px', background: '#2A4D37', color: 'white', borderRadius: '99px', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer' }}
            >
              Done
            </button>
          </motion.div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '22px' }}>
              <div>
                <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: '#1A1C1E', marginBottom: '4px' }}>Book Appointment</h2>
                <p style={{ color: '#5C635B', fontSize: '0.88rem' }}>{doctor.name} · {doctor.clinic}</p>
              </div>
              <button onClick={onClose} style={{ width: '34px', height: '34px', borderRadius: '50%', border: '1.5px solid #E0DDD6', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={16} color="#5C635B" />
              </button>
            </div>

            {/* Consultation type */}
            <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#8E9B8E', marginBottom: '10px' }}>Consultation Type</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '22px' }}>
              {[
                { id: 'online', label: 'Online', sub: `₹${doctor.fee.online} · Google Meet`, icon: <Video size={18} /> },
                { id: 'offline', label: 'Clinic Visit', sub: `₹${doctor.fee.offline} · In Person`, icon: <MapPin size={18} /> },
              ].map(opt => (
                <div key={opt.id} onClick={() => setMode(opt.id)}
                  style={{ padding: '14px', borderRadius: '14px', border: mode === opt.id ? '2px solid #0369A1' : '1.5px solid #E0DDD6', background: mode === opt.id ? '#E0F2FE' : 'white', cursor: 'pointer', transition: 'all 0.2s ease' }}>
                  <div style={{ color: mode === opt.id ? '#0369A1' : '#5C635B', marginBottom: '6px' }}>{opt.icon}</div>
                  <p style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.9rem' }}>{opt.label}</p>
                  <p style={{ fontSize: '0.78rem', color: '#5C635B', marginTop: '2px' }}>{opt.sub}</p>
                </div>
              ))}
            </div>

            {/* Available days */}
            <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#8E9B8E', marginBottom: '10px' }}>Available Days</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '22px' }}>
              {doctor.available.map(day => (
                <button key={day} onClick={() => setSelectedDay(day)}
                  style={{ padding: '7px 16px', borderRadius: '10px', border: selectedDay === day ? '2px solid #0369A1' : '1.5px solid #E0DDD6', background: selectedDay === day ? '#0369A1' : 'white', color: selectedDay === day ? 'white' : '#5C635B', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.18s ease' }}>
                  {day}
                </button>
              ))}
            </div>

            {/* Time slots */}
            <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#8E9B8E', marginBottom: '10px' }}>Choose Time Slot</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '26px' }}>
              {doctor.slots.map(slot => (
                <button key={slot} onClick={() => setSelectedSlot(slot)}
                  style={{ padding: '7px 14px', borderRadius: '10px', border: selectedSlot === slot ? '2px solid #0369A1' : '1.5px solid #E0DDD6', background: selectedSlot === slot ? '#E0F2FE' : 'white', color: selectedSlot === slot ? '#0369A1' : '#5C635B', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.18s ease', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Clock size={12} /> {slot}
                </button>
              ))}
            </div>

            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleBook} disabled={!selectedDay || !selectedSlot}
              style={{ width: '100%', padding: '15px', background: (!selectedDay || !selectedSlot) ? '#E0DDD6' : '#0369A1', color: 'white', borderRadius: '14px', fontWeight: 700, fontSize: '1rem', cursor: (!selectedDay || !selectedSlot) ? 'not-allowed' : 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif', transition: 'all 0.2s ease' }}>
              {(!selectedDay || !selectedSlot) ? 'Select Day & Slot to Continue' : `Confirm Appointment · ₹${mode === 'online' ? doctor.fee.online : doctor.fee.offline}`}
            </motion.button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

/* ── Main Dermatologist Page ── */
const DermatologistPage = ({ userData }) => {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [filterSpecialty, setFilterSpecialty] = useState('All');

  const allSpecialties = ['All', 'Acne Treatment', 'Pigmentation', 'PCOS Acne', 'Sensitive Skin', 'Laser Therapy', 'Anti-Aging'];

  const doctorsList = userData?.recommendations?.dermatologist || [];
  
  // Format doctors from Gemini CSV-backed response to match UI expectations
  let parsedDoctors = doctorsList.map((d, i) => {
    // Parse experience string like "12 years" → 12
    const expNum = d.experience ? parseInt(String(d.experience)) : 10;
    // Parse specialization string like "acne, hair" → array
    const specs = d.specialization
      ? d.specialization.split(',').map(s => s.trim())
      : ['General Dermatology'];
    return {
      id: i,
      name: d.name || d.doctor_name || 'Doctor',
      clinic: d.clinic || d.clinic_name || 'Skin Clinic',
      hospital: d.clinic || d.clinic_name || 'Indore',
      experience: expNum,
      rating: parseFloat(d.rating) || 4.5,
      reviews: Math.floor(Math.random() * 300) + 100,
      location: d.location || 'Indore',
      specialties: specs,
      reason: d.reason || '',
      fee: { online: 400, offline: 700 },
      available: ['Mon', 'Wed', 'Fri', 'Sat'],
      slots: ['10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM'],
      avatar: i % 2 === 0 ? '👩‍⚕️' : '👨‍⚕️',
      badge: i === 0 ? '⭐ Top Match' : 'Recommended',
      badgeColor: i === 0 ? '#2A4D37' : '#0369A1',
      badgeBg: i === 0 ? '#EAF2E3' : '#E0F2FE',
    };
  });

  // Fallback if the AI analysis hasn't populated doctors yet (e.g. user skipped analysis or has outdated state)
  if (parsedDoctors.length === 0) {
    parsedDoctors = [
      {
        id: 1, name: 'Dr. Priya Sharma', clinic: 'Glow Skin Clinic', hospital: 'Apollo Hospital, Indore', experience: 14, rating: 4.9, reviews: 312, location: 'Vijay Nagar, Indore', specialties: ['Acne Treatment', 'Pigmentation', 'Anti-Aging'], fee: { online: 500, offline: 800 }, available: ['Mon', 'Wed', 'Fri', 'Sat'], slots: ['10:00 AM', '11:00 AM', '2:00 PM', '4:00 PM', '5:30 PM'], avatar: '👩‍⚕️', badge: 'Top Rated', badgeColor: '#2A4D37', badgeBg: '#EAF2E3'
      },
      {
        id: 2, name: 'Dr. Rahul Mehta', clinic: 'DermaCare Centre', hospital: 'Bombay Hospital, Indore', experience: 9, rating: 4.7, reviews: 186, location: 'MG Road, Indore', specialties: ['Acne Scars', 'Laser Therapy', 'Eczema'], fee: { online: 400, offline: 700 }, available: ['Tue', 'Thu', 'Sat', 'Sun'], slots: ['9:00 AM', '11:30 AM', '3:00 PM', '5:00 PM'], avatar: '👨‍⚕️', badge: 'Most Experienced', badgeColor: '#7C4DFF', badgeBg: '#F3EFFF'
      },
      {
        id: 3, name: 'Dr. Anjali Verma', clinic: 'Skin & You Clinic', hospital: 'Choithram Hospital, Indore', experience: 11, rating: 4.8, reviews: 247, location: 'Palasia, Indore', specialties: ['Sensitive Skin', 'PCOS Acne', 'Chemical Peels'], fee: { online: 450, offline: 750 }, available: ['Mon', 'Tue', 'Thu', 'Sat'], slots: ['10:30 AM', '12:00 PM', '3:30 PM', '6:00 PM'], avatar: '👩‍⚕️', badge: 'PCOS Specialist', badgeColor: '#B45309', badgeBg: '#FFF8EE'
      },
      {
        id: 4, name: 'Dr. Sanjay Patidar', clinic: 'ClearSkin Dermatology', hospital: 'Medanta Hospital, Indore', experience: 17, rating: 4.6, reviews: 421, location: 'Scheme 54, Indore', specialties: ['Vitiligo', 'Psoriasis', 'Hair Loss'], fee: { online: 600, offline: 1000 }, available: ['Mon', 'Wed', 'Fri'], slots: ['9:30 AM', '11:00 AM', '2:30 PM', '4:30 PM'], avatar: '👨‍⚕️', badge: 'Senior Dermatologist', badgeColor: '#0369A1', badgeBg: '#E0F2FE'
      }
    ];
  }

  const filtered = filterSpecialty === 'All'
    ? parsedDoctors
    : parsedDoctors.filter(d => d.specialties.some(s => s.toLowerCase().includes(filterSpecialty.toLowerCase())));

  return (
    <div style={{ minHeight: '100vh', background: '#F0F7FF' }}>
      {/* Top bar */}
      <div style={{ background: 'white', borderBottom: '1px solid #E0EEF9', padding: '16px 32px', display: 'flex', alignItems: 'center', gap: '16px', position: 'sticky', top: 0, zIndex: 100 }}>
        <button onClick={() => navigate('/approach')} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#5C635B', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', padding: '8px 14px', borderRadius: '10px', border: '1.5px solid #E0DDD6', background: 'white' }}>
          <ArrowLeft size={16} /> Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '34px', height: '34px', background: '#0369A1', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>🩺</div>
          <div>
            <p style={{ fontWeight: 800, fontSize: '1rem', color: '#1A1C1E', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Dermatologist Consultations</p>
            <p style={{ fontSize: '0.75rem', color: '#5C635B' }}>Indore, Madhya Pradesh · {parsedDoctors.length} doctors available</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '36px 22px' }}>
        {/* Banner */}
        <motion.div initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          style={{ background: 'linear-gradient(135deg, #0369A1, #0EA5E9)', borderRadius: '22px', padding: '28px 36px', marginBottom: '32px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.8, marginBottom: '6px' }}>Dermatologist Mode</p>
            <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.8rem', marginBottom: '8px', lineHeight: 1.2 }}>Book a Skin Consultation</h1>
            <p style={{ opacity: 0.85, fontSize: '0.9rem' }}>Connect with certified dermatologists in Indore. Online or offline — your choice.</p>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            {[{ label: 'Online', sub: 'from ₹400', icon: '💻' }, { label: 'Offline', sub: 'Visit clinic', icon: '🏥' }].map(opt => (
              <div key={opt.label} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '14px', padding: '14px 18px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{opt.icon}</div>
                <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>{opt.label}</p>
                <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>{opt.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Specialty filter */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
          {allSpecialties.map(s => (
            <button key={s} onClick={() => setFilterSpecialty(s)}
              style={{ padding: '7px 16px', borderRadius: '99px', border: filterSpecialty === s ? '2px solid #0369A1' : '1.5px solid #D1E8F7', background: filterSpecialty === s ? '#0369A1' : 'white', color: filterSpecialty === s ? 'white' : '#5C635B', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.18s ease' }}>
              {s}
            </button>
          ))}
        </div>

        {/* Doctor cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {filtered.map((doc, i) => (
            <motion.div key={doc.id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -3 }}
              style={{ background: 'white', borderRadius: '20px', padding: '26px 28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1.5px solid #E0EEF9', transition: 'all 0.2s ease' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                {/* Avatar */}
                <div style={{ width: '72px', height: '72px', borderRadius: '18px', background: doc.badgeBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem', flexShrink: 0, border: `1.5px solid ${doc.badgeColor}25` }}>
                  {doc.avatar}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '4px' }}>
                    <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#1A1C1E' }}>{doc.name}</h3>
                    <span style={{ padding: '3px 12px', borderRadius: '99px', background: doc.badgeBg, color: doc.badgeColor, fontSize: '0.7rem', fontWeight: 700, border: `1px solid ${doc.badgeColor}30` }}>{doc.badge}</span>
                  </div>
                  <p style={{ color: '#5C635B', fontSize: '0.85rem', marginBottom: '6px' }}>{doc.clinic} · {doc.hospital}</p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <StarRating rating={doc.rating} />
                    <span style={{ fontSize: '0.8rem', color: '#8E9B8E' }}>({doc.reviews} reviews)</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#5C635B' }}>
                      <Award size={13} />
                      <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{doc.experience} yrs experience</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#5C635B' }}>
                      <MapPin size={13} />
                      <span style={{ fontSize: '0.82rem' }}>{doc.location}</span>
                    </div>
                  </div>

                  {/* Specialties */}
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: doc.reason ? '8px' : '10px' }}>
                    {doc.specialties.map(s => (
                      <span key={s} style={{ padding: '3px 10px', borderRadius: '99px', background: '#F0F7FF', color: '#0369A1', fontSize: '0.72rem', fontWeight: 600, border: '1px solid #BAE6FD' }}>{s}</span>
                    ))}
                  </div>

                  {/* AI match reason */}
                  {doc.reason && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', background: '#F0FFF4', border: '1px solid #86EFAC', borderRadius: '10px', padding: '7px 10px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '0.72rem' }}>✅</span>
                      <p style={{ fontSize: '0.75rem', color: '#166534', fontWeight: 600, margin: 0 }}>{doc.reason}</p>
                    </div>
                  )}

                  {/* Available days */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <Calendar size={13} color="#8E9B8E" />
                    <span style={{ fontSize: '0.78rem', color: '#8E9B8E', fontWeight: 600 }}>Available:</span>
                    {doc.available.map(d => (
                      <span key={d} style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0369A1', background: '#E0F2FE', padding: '2px 8px', borderRadius: '6px' }}>{d}</span>
                    ))}
                  </div>
                </div>

                {/* Fee + Book */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px', flexShrink: 0 }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.72rem', color: '#8E9B8E', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Consultation Fee</p>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
                      <div style={{ textAlign: 'center' }}>
                        <p style={{ fontWeight: 800, color: '#0369A1', fontSize: '1rem' }}>₹{doc.fee.online}</p>
                        <p style={{ fontSize: '0.68rem', color: '#8E9B8E' }}>Online</p>
                      </div>
                      <div style={{ width: '1px', background: '#E0DDD6' }} />
                      <div style={{ textAlign: 'center' }}>
                        <p style={{ fontWeight: 800, color: '#0369A1', fontSize: '1rem' }}>₹{doc.fee.offline}</p>
                        <p style={{ fontSize: '0.68rem', color: '#8E9B8E' }}>Offline</p>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ padding: '8px 14px', borderRadius: '10px', border: '1.5px solid #BAE6FD', background: '#E0F2FE', color: '#0369A1', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Video size={13} /> Online
                    </button>
                    <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => setSelectedDoctor(doc)}
                      style={{ padding: '10px 20px', borderRadius: '10px', background: '#0369A1', color: 'white', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 14px rgba(3,105,161,0.3)' }}>
                      <Calendar size={14} /> Book Now
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <div style={{ marginTop: '28px', padding: '16px 20px', background: '#E0F2FE', borderRadius: '14px', border: '1px solid #BAE6FD' }}>
          <p style={{ fontSize: '0.85rem', color: '#0369A1', fontWeight: 600 }}>
            🩺 <strong>Dermatologist Mode:</strong> This is a professional consultation platform. No skincare routine is generated here. Your doctor will provide personalized guidance after consultation.
          </p>
        </div>
      </div>

      {/* Booking modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <BookingModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} onConfirm={() => setSelectedDoctor(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default DermatologistPage;
