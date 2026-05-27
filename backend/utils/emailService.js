/**
 * emailService.js
 * Nodemailer wrapper — sends password reset emails.
 * Configured via environment variables so you can swap SMTP providers.
 */

const nodemailer = require('nodemailer');

// ── Build transporter from env vars ──────────────────────────────────────────
function createTransporter() {
  return nodemailer.createTransport({
    host:   process.env.EMAIL_HOST   || 'smtp.gmail.com',
    port:   parseInt(process.env.EMAIL_PORT || '587'),
    secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for 587
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

/**
 * Send password reset email.
 * @param {string} toEmail    – recipient
 * @param {string} resetToken – raw token (NOT hashed)
 * @param {string} resetLink  – full URL e.g. http://localhost:5173/reset-password/<token>
 */
async function sendPasswordResetEmail(toEmail, resetToken, resetLink) {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"Skinzy 🌿" <${process.env.EMAIL_USER}>`,
    to:   toEmail,
    subject: 'Reset Your Skinzy Password 🔐',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; background: #FBF9F4; margin: 0; padding: 0; }
          .container { max-width: 520px; margin: 40px auto; background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.08); }
          .header { background: linear-gradient(135deg, #2A4D37, #3D6B4F); padding: 36px 32px; text-align: center; }
          .header h1 { color: white; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px; }
          .header p { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 14px; }
          .body { padding: 36px 32px; }
          .body p { color: #5C635B; font-size: 15px; line-height: 1.7; margin: 0 0 16px; }
          .btn { display: inline-block; margin: 8px 0 24px; padding: 15px 36px; background: #2A4D37; color: white !important; border-radius: 99px; font-weight: 700; font-size: 15px; text-decoration: none; }
          .divider { border: none; border-top: 1px solid #F0EDE6; margin: 20px 0; }
          .link-box { background: #F4F2ED; border-radius: 10px; padding: 12px 16px; font-size: 12px; color: #5C635B; word-break: break-all; }
          .footer { background: #F4F2ED; padding: 20px 32px; text-align: center; }
          .footer p { color: #8E9B8E; font-size: 12px; margin: 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🌿 Skinzy</h1>
            <p>Your personalized skincare companion</p>
          </div>
          <div class="body">
            <p>Hi there 👋</p>
            <p>We received a request to reset the password for your Skinzy account. Click the button below to set a new password — the link expires in <strong>15 minutes</strong>.</p>
            <div style="text-align:center">
              <a href="${resetLink}" class="btn">Reset My Password</a>
            </div>
            <hr class="divider" />
            <p style="font-size:13px">If the button above doesn't work, copy and paste this link into your browser:</p>
            <div class="link-box">${resetLink}</div>
            <hr class="divider" />
            <p style="font-size:13px;color:#8E9B8E">If you didn't request a password reset, you can safely ignore this email. Your password won't change.</p>
          </div>
          <div class="footer">
            <p>© 2026 Skinzy · All rights reserved</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  const info = await transporter.sendMail(mailOptions);
  return info;
}

/**
 * Send appointment confirmation.
 */
async function sendAppointmentEmail(userEmail, userName, appointmentDetails) {
  const transporter = createTransporter();

  const { doctorName, clinicName, date, time, mode, meetLink } = appointmentDetails;

  const mailOptions = {
    from: `"Skinzy 🌿" <${process.env.EMAIL_USER || 'no-reply@skinzy.ai'}>`,
    to:   userEmail,
    subject: 'Skinzy Appointment Confirmed ✅',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; background: #FBF9F4; margin: 0; padding: 0; }
          .container { max-width: 520px; margin: 40px auto; background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.08); }
          .header { background: linear-gradient(135deg, #0369A1, #0284C7); padding: 36px 32px; text-align: center; }
          .header h1 { color: white; margin: 0; font-size: 24px; font-weight: 800; }
          .body { padding: 36px 32px; }
          .body p { color: #5C635B; font-size: 15px; line-height: 1.7; margin: 0 0 16px; }
          .details { background: #E0F2FE; border: 1px solid #BAE6FD; padding: 18px; border-radius: 12px; margin-bottom: 24px; }
          .details strong { color: #0369A1; display: inline-block; width: 60px; }
          .btn { display: inline-block; padding: 15px 36px; background: #0369A1; color: white !important; border-radius: 99px; font-weight: 700; text-decoration: none; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🗓️ Appointment Confirmed</h1>
          </div>
          <div class="body">
            <p>Hello ${userName},</p>
            <p>Your appointment has been successfully booked.</p>
            <div class="details">
              <p style="margin:0 0 6px 0;"><strong>Doctor:</strong> Dr. ${doctorName}</p>
              <p style="margin:0 0 6px 0;"><strong>Clinic:</strong> ${clinicName}</p>
              <p style="margin:0 0 6px 0;"><strong>Date:</strong> ${date}</p>
              <p style="margin:0 0 6px 0;"><strong>Time:</strong> ${time}</p>
              <p style="margin:0;"><strong>Mode:</strong> ${mode.charAt(0).toUpperCase() + mode.slice(1)}</p>
            </div>
            ${mode === 'online' && meetLink ? `
              <p>At the time of your appointment, click the button below to join the Google Meet session:</p>
              <div style="text-align:center; margin: 24px 0;">
                <a href="${meetLink}" class="btn">Join Google Meet</a>
              </div>
            ` : ''}
            <p style="margin-top:24px;">Thank you for using Skinzy!</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Hello ${userName},\n\nYour appointment has been successfully booked.\n\nDoctor: Dr. ${doctorName}\nClinic: ${clinicName}\nDate: ${date}\nTime: ${time}\nMode: ${mode.charAt(0).toUpperCase() + mode.slice(1)}\n\nThank you for using Skinzy!`
  };

  return await transporter.sendMail(mailOptions);
}

module.exports = { sendPasswordResetEmail, sendAppointmentEmail };
