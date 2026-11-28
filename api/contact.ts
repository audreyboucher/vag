import { Resend } from 'resend';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  ownerNotificationHtml,
  ownerNotificationSubject
} from './_emails/ownerNotification.js';
import {
  senderConfirmationHtml,
  senderConfirmationSubject
} from './_emails/senderConfirmation.js';

const EMAIL_ADDRESS = process.env.EMAIL_ADDRESS || 'contact@leveloagaufres.fr';
const EMAIL_FROM = process.env.EMAIL_FROM || 'no-reply@leveloagaufres.fr';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Ensure body is parsed if sent as JSON string or object
  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const { name, email, message } = body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // ✅ Read API Key inside handler
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error('RESEND_API_KEY is not defined in environment variables');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  // ✅ Instantiate Resend inside handler
  const resend = new Resend(apiKey);

  try {
    // 1. Email to Receiver (Owner)
    const ownerEmailPromise = resend.emails.send({
      from: `Le Vélo à Gaufres <${EMAIL_FROM}>`,
      to: EMAIL_ADDRESS,
      replyTo: email,
      subject: ownerNotificationSubject(name),
      html: ownerNotificationHtml({ name, email, message })
    });

    // 2. Confirmation Email to Sender
    const senderEmailPromise = resend.emails.send({
      from: `Le Vélo à Gaufres <${EMAIL_FROM}>`,
      to: email,
      subject: senderConfirmationSubject,
      html: senderConfirmationHtml(name)
    });

    await Promise.all([ownerEmailPromise, senderEmailPromise]);

    return res.status(200).json({ success: true, message: 'Submitted successfully' });
  } catch (err) {
    console.error('Error handling contact form:', err);
    return res.status(500).json({ error: 'Failed to process request' });
  }
}