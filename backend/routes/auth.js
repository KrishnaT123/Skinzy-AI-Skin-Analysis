const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('../db');
const { sendPasswordResetEmail } = require('../utils/emailService');

const router = express.Router();

// ── Register ───────────────────────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, age, gender } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required.' });
    }

    // Check if email already exists
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert user
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, age, gender) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, age || null, gender || null]
    );

    const userId = result.insertId;

    // Generate JWT
    const token = jwt.sign(
      { userId, email },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      message: 'Account created successfully!',
      token,
      user: { id: userId, name, email, age, gender },
    });
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ error: 'Registration failed. Please try again.' });
  }
});

// ── Login ──────────────────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // Find user
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(401).json({ error: 'No account found with this email.' });
    }

    const user = rows[0];

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Incorrect password. Please try again.' });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    // Fetch saved data for this user
    const [[quizRow]] = await pool.query(
      'SELECT answers FROM quiz_results WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [user.id]
    );
    const [[analysisRow]] = await pool.query(
      'SELECT result, mode, budget FROM skin_analyses WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [user.id]
    );
    const [[routineRow]] = await pool.query(
      'SELECT data, mode, budget FROM routines WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [user.id]
    );

    res.json({
      message: 'Login successful!',
      token,
      user: { id: user.id, name: user.name, email: user.email, age: user.age, gender: user.gender },
      savedData: {
        quizResults: quizRow ? (typeof quizRow.answers === 'string' ? JSON.parse(quizRow.answers) : quizRow.answers) : null,
        imageAnalysis: analysisRow ? (typeof analysisRow.result === 'string' ? JSON.parse(analysisRow.result) : analysisRow.result) : null,
        routine: routineRow ? (typeof routineRow.data === 'string' ? JSON.parse(routineRow.data) : routineRow.data) : null,
        mode: routineRow?.mode || analysisRow?.mode || null,
        budget: routineRow?.budget || analysisRow?.budget || null,
      },
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Login failed. Please try again.' });
  }
});

// ── Forgot Password ────────────────────────────────────────────────────────
router.post('/forgot-password', async (req, res) => {
  // Always respond with the same message to prevent email enumeration
  const SAFE_MSG = 'If that email exists in our system, a reset link has been sent.';

  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required.' });

    const [rows] = await pool.query('SELECT id, email FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      // Don't reveal that the account doesn't exist
      return res.json({ message: SAFE_MSG });
    }

    const user = rows[0];

    // Generate a cryptographically secure random token
    const rawToken = crypto.randomBytes(32).toString('hex');

    // Hash the token before storing (so even if DB is breached, tokens are useless)
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    // Expiry: 15 minutes from now
    const expiry = new Date(Date.now() + 15 * 60 * 1000);

    await pool.query(
      'UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?',
      [hashedToken, expiry, user.id]
    );

    // Build reset link (frontend URL)
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    const resetLink = `${frontendUrl}/reset-password/${rawToken}`;

    // Send email (fire — if it fails, log it but don't expose to user)
    try {
      await sendPasswordResetEmail(user.email, rawToken, resetLink);
      console.log(`✅ Reset email sent to ${user.email}`);
    } catch (mailErr) {
      console.error('❌ Email send failed:', mailErr.message);
      // Still respond safely — we don't want to leak errors
    }

    res.json({ message: SAFE_MSG });
  } catch (err) {
    console.error('Forgot password error:', err.message);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// ── Reset Password ─────────────────────────────────────────────────────────
router.post('/reset-password/:token', async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!token || !password) {
      return res.status(400).json({ error: 'Token and new password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    // Hash incoming token to compare with stored hash
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    // Find user with this token that hasn't expired
    const [rows] = await pool.query(
      'SELECT id FROM users WHERE reset_token = ? AND reset_token_expiry > NOW()',
      [hashedToken]
    );

    if (rows.length === 0) {
      return res.status(400).json({ error: 'This reset link is invalid or has expired. Please request a new one.' });
    }

    const userId = rows[0].id;

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Update password and clear reset token
    await pool.query(
      'UPDATE users SET password = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?',
      [hashedPassword, userId]
    );

    res.json({ message: 'Password updated successfully! You can now log in with your new password.' });
  } catch (err) {
    console.error('Reset password error:', err.message);
    res.status(500).json({ error: 'Failed to reset password. Please try again.' });
  }
});

module.exports = router;

