// file: lib/services/email-service.ts

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@jkcareerhub.com';

interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  if (!RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not set, skipping email');
    return false;
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: options.from || FROM_EMAIL,
        to: Array.isArray(options.to) ? options.to : [options.to],
        subject: options.subject,
        html: options.html,
      }),
    });
    const data = await res.json();
    if (!res.ok) { console.error('Email send error:', data); return false; }
    return true;
  } catch (err) {
    console.error('Email service error:', err);
    return false;
  }
}

export async function sendWelcomeEmail(email: string, name: string) {
  return sendEmail({
    to: email,
    subject: 'Welcome to JK Career Hub!',
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #3b82f6;">Welcome to JK Career Hub!</h1>
        <p>Hi ${name || 'there'},</p>
        <p>Thank you for joining JK Career Hub — your one-stop platform for Jobs, Admissions, and Career guidance in Jammu & Kashmir.</p>
        <p>Here's what you can do:</p>
        <ul>
          <li>Browse latest government job openings</li>
          <li>Track admission deadlines</li>
          <li>Download previous year papers</li>
          <li>Get personalized notifications</li>
        </ul>
        <p>Best of luck!</p>
        <p><strong>Team JK Career Hub</strong></p>
      </div>
    `,
  });
}

export async function sendContactConfirmation(email: string, name: string) {
  return sendEmail({
    to: email,
    subject: 'We received your message - JK Career Hub',
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Thank you for contacting us!</h2>
        <p>Hi ${name},</p>
        <p>We've received your message and will get back to you within 24 hours.</p>
        <p><strong>Team JK Career Hub</strong></p>
      </div>
    `,
  });
}
