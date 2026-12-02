import 'dotenv/config';
import nodemailer from 'nodemailer';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Le nom doit contenir au moins 2 caractères.').max(120),
  email: z.string().trim().email('Adresse e-mail invalide.').max(200),
  subject: z.string().trim().min(3, 'Le sujet doit contenir au moins 3 caractères.').max(160),
  message: z
    .string()
    .trim()
    .min(10, 'Le message doit contenir au moins 10 caractères.')
    .max(2000, 'Le message est trop long (2000 caractères maximum).'),
});

const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL?.trim() || 'josephbebi48@gmail.com';
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL?.trim() || CONTACT_TO_EMAIL;
const SMTP_HOST = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
const SMTP_PORT = Number(process.env.SMTP_PORT ?? 465);
const SMTP_SECURE = (process.env.SMTP_SECURE ?? 'true').toLowerCase() !== 'false';
const SMTP_USER = process.env.SMTP_USER?.trim() || CONTACT_FROM_EMAIL;
const SMTP_PASS = process.env.SMTP_PASS?.trim() || '';

const mailer = SMTP_PASS
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_SECURE,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null;

function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  );
}

function getAllowedOrigins() {
  const raw = process.env.CLIENT_URL?.trim() || '';
  return raw
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
}

function setCors(req, res) {
  const origin = req.headers.origin;
  const allowed = getAllowedOrigins();
  if (origin && (allowed.includes('*') || allowed.includes(origin))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  const result = contactSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: result.error.issues[0]?.message ?? 'Données invalides.',
    });
  }

  if (!mailer) {
    console.warn('[contact] SMTP_PASS absent : e-mail non envoyé.');
    return res.status(503).json({
      error:
        "Le service d'e-mail n'est pas configuré. Écrivez directement à josephbebi48@gmail.com.",
    });
  }

  const { name, email, subject, message } = result.data;

  try {
    const info = await mailer.sendMail({
      from: `Portfolio Joseph Bebi <${CONTACT_FROM_EMAIL}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `[Portfolio] ${subject.replace(/[\r\n]+/g, ' ')}`,
      text: [
        'Nouveau message depuis le portfolio',
        '',
        `Nom : ${name}`,
        `E-mail : ${email}`,
        `Sujet : ${subject}`,
        '',
        message,
      ].join('\n'),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1a1a1a">
          <h2 style="margin:0 0 16px">Nouveau message depuis le portfolio</h2>
          <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
          <p><strong>E-mail :</strong> ${escapeHtml(email)}</p>
          <p><strong>Sujet :</strong> ${escapeHtml(subject)}</p>
          <hr style="border:none;border-top:1px solid #ddd;margin:20px 0" />
          <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return res.status(200).json({
      ok: true,
      id: info.messageId,
      emailSent: true,
      message: 'Message reçu. Merci !',
    });
  } catch (error) {
    console.error('[contact] Envoi impossible :', error?.message ?? error);
    return res.status(500).json({
      error: "Le message n'a pas pu être envoyé. Merci de réessayer ou d'écrire par e-mail.",
    });
  }
}
