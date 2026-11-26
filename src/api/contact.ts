// Resend API contact handler
// Configure by setting RESEND_API_KEY environment variable
// and ensuring from email is verified in Resend dashboard

import { Resend } from 'resend';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const sendResendEmail = async (payload: ContactPayload) => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured');
  }

  const resend = new Resend(apiKey);

  const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: ['abdulwahab12.pk@gmail.com'],
    replyTo: payload.email,
    subject: `Portfolio Contact: ${payload.subject}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage: ${payload.message}`,
  });

  if (error) {
    throw error;
  }

  return { success: true, data };
};
