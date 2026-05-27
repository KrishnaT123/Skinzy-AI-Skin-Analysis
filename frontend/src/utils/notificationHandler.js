/**
 * notificationHandler.js
 * Lightweight toast + local-scheduler for Skinzy
 * No dependencies — uses vanilla DOM injection
 */

// ── Toast container (injected once) ──────────────────────────────────────────
let _container = null;
function getContainer() {
  if (_container) return _container;
  _container = document.createElement('div');
  _container.id = 'skinzy-toast-container';
  Object.assign(_container.style, {
    position: 'fixed',
    bottom: '28px',
    right: '24px',
    zIndex: '99999',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    pointerEvents: 'none',
  });
  document.body.appendChild(_container);
  return _container;
}

// ── Show toast ────────────────────────────────────────────────────────────────
/**
 * @param {string} message  – Text to display
 * @param {'success'|'info'|'reminder'|'error'} type
 * @param {number}  duration – ms before auto-dismiss (default 4000)
 */
export function showToast(message, type = 'success', duration = 4000) {
  const container = getContainer();

  const STYLES = {
    success:  { bg: '#EAF2E3', border: '#C8DFC0', color: '#2A4D37', icon: '✅' },
    info:     { bg: '#F3EFFF', border: '#D4C8FF', color: '#7C4DFF', icon: '💜' },
    reminder: { bg: '#E0F2FE', border: '#BAE6FD', color: '#0369A1', icon: '🔔' },
    error:    { bg: '#FFF0F0', border: '#FFC0C0', color: '#C0392B', icon: '❌' },
  };
  const s = STYLES[type] || STYLES.info;

  // Create toast element
  const toast = document.createElement('div');
  toast.style.cssText = `
    background: ${s.bg};
    border: 1.5px solid ${s.border};
    color: ${s.color};
    border-radius: 14px;
    padding: 13px 18px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 700;
    font-size: 0.88rem;
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 260px;
    max-width: 360px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.10);
    pointer-events: auto;
    cursor: pointer;
    opacity: 0;
    transform: translateX(20px);
    transition: opacity 0.25s ease, transform 0.25s ease;
  `;

  toast.innerHTML = `<span style="font-size:1.1rem;flex-shrink:0">${s.icon}</span><span style="flex:1">${message}</span>`;
  toast.addEventListener('click', () => dismiss(toast));

  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(0)';
    });
  });

  // Auto-dismiss
  const timer = setTimeout(() => dismiss(toast), duration);
  toast._timer = timer;
}

function dismiss(toast) {
  clearTimeout(toast._timer);
  toast.style.opacity = '0';
  toast.style.transform = 'translateX(20px)';
  setTimeout(() => toast.remove(), 280);
}

// ── Appointment reminder scheduler ───────────────────────────────────────────
const REMINDER_KEY = 'skinzy_appointment_reminders';

/**
 * Schedule a browser reminder for an appointment.
 * Uses setTimeout — works for same-session reminders (≤ a few hours).
 * For cross-session, reminders are persisted in localStorage and re-registered on app load.
 *
 * @param {string} appointmentId  – unique id
 * @param {string} doctorName
 * @param {string} dateTimeStr    – ISO string or human readable (used for display)
 * @param {Date}   appointmentDate – actual Date object
 * @param {number} minutesBefore  – how early to remind (default 30)
 */
export function scheduleAppointmentReminder({
  appointmentId,
  doctorName,
  dateTimeStr,
  appointmentDate,
  minutesBefore = 30,
}) {
  const reminderTime = new Date(appointmentDate.getTime() - minutesBefore * 60 * 1000);
  const now = new Date();
  const msUntilReminder = reminderTime.getTime() - now.getTime();

  // Persist so we can re-schedule after page reload
  const stored = getStoredReminders();
  stored[appointmentId] = {
    appointmentId,
    doctorName,
    dateTimeStr,
    appointmentDate: appointmentDate.toISOString(),
    minutesBefore,
    reminded: false,
  };
  saveReminders(stored);

  if (msUntilReminder > 0) {
    setTimeout(() => {
      showToast(
        `🔔 Reminder: Your appointment with ${doctorName} is in ${minutesBefore} minutes (${dateTimeStr})`,
        'reminder',
        8000
      );
      markReminded(appointmentId);
    }, msUntilReminder);
  }
}

function getStoredReminders() {
  try { return JSON.parse(localStorage.getItem(REMINDER_KEY) || '{}'); } catch { return {}; }
}
function saveReminders(data) {
  localStorage.setItem(REMINDER_KEY, JSON.stringify(data));
}
function markReminded(id) {
  const stored = getStoredReminders();
  if (stored[id]) { stored[id].reminded = true; saveReminders(stored); }
}

/**
 * Call this once on app startup to re-register any pending reminders
 * that were persisted across page reloads.
 */
export function rehydrateReminders() {
  const stored = getStoredReminders();
  Object.values(stored).forEach(r => {
    if (r.reminded) return;
    scheduleAppointmentReminder({
      appointmentId: r.appointmentId,
      doctorName: r.doctorName,
      dateTimeStr: r.dateTimeStr,
      appointmentDate: new Date(r.appointmentDate),
      minutesBefore: r.minutesBefore,
    });
  });
}

// ── Skincare routine reminder ─────────────────────────────────────────────────
const SKINCARE_KEY = 'skinzy_skincare_reminder';

/**
 * Save skincare reminder settings.
 * @param {{ enabled: boolean, morningTime: string, nightTime: string }} settings
 */
export function saveSkincareSetting(settings) {
  localStorage.setItem(SKINCARE_KEY, JSON.stringify(settings));
}

export function getSkincareSetting() {
  try { return JSON.parse(localStorage.getItem(SKINCARE_KEY) || 'null'); } catch { return null; }
}

/**
 * Register daily skincare reminders using setInterval.
 * Call once on app startup (and again whenever settings change).
 */
let _morningTimer = null;
let _nightTimer = null;

export function registerSkincareReminders() {
  const s = getSkincareSetting();
  if (!s || !s.enabled) return;

  // Clear existing timers
  if (_morningTimer) clearInterval(_morningTimer);
  if (_nightTimer) clearInterval(_nightTimer);

  function msUntilNext(timeStr) {
    const [hStr, mStr] = timeStr.split(':');
    const now = new Date();
    const target = new Date();
    target.setHours(parseInt(hStr, 10), parseInt(mStr, 10), 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1); // schedule next day
    return target.getTime() - now.getTime();
  }

  function scheduleDaily(timeStr, label, toastMsg) {
    const ms = msUntilNext(timeStr);
    setTimeout(() => {
      showToast(toastMsg, 'reminder', 8000);
      // Re-schedule for next day
      setInterval(() => showToast(toastMsg, 'reminder', 8000), 24 * 60 * 60 * 1000);
    }, ms);
  }

  if (s.morningTime) {
    scheduleDaily(s.morningTime, 'morning', `☀️ Time for your Morning Skincare Routine! Don't forget your SPF ✨`);
  }
  if (s.nightTime) {
    scheduleDaily(s.nightTime, 'night', `🌙 Time for your Night Skincare Routine! Your skin repairs while you sleep ✨`);
  }
}
