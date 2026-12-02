import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

const PORT = Number(process.env.PORT ?? 4001);
const CLIENT_URL = process.env.CLIENT_URL?.trim() || 'http://localhost:5174';

// Destinataire des messages du formulaire de contact.
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL?.trim() || 'josephbebi48@gmail.com';
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL?.trim() || CONTACT_TO_EMAIL;

// SMTP (Gmail par défaut). Renseignez SMTP_PASS avec un mot de passe
// d'application Gmail pour activer l'envoi réel des e-mails.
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

if (mailer) {
  console.log(`[contact] E-mails envoyés vers ${CONTACT_TO_EMAIL} via ${SMTP_HOST}.`);
} else {
  console.warn(
    '[contact] SMTP_PASS absent : les messages sont enregistrés localement mais aucun e-mail n’est envoyé.',
  );
}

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

async function sendContactEmail(entry) {
  if (!mailer) return { sent: false, reason: 'smtp-not-configured' };

  try {
    await mailer.sendMail({
      from: `Portfolio Joseph Bebi <${CONTACT_FROM_EMAIL}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: entry.email,
      subject: `[Portfolio] ${entry.subject.replace(/[\r\n]+/g, ' ')}`,
      text: [
        `Nouveau message depuis le portfolio`,
        ``,
        `Nom : ${entry.name}`,
        `E-mail : ${entry.email}`,
        `Sujet : ${entry.subject}`,
        ``,
        entry.message,
      ].join('\n'),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1a1a1a">
          <h2 style="margin:0 0 16px">Nouveau message depuis le portfolio</h2>
          <p><strong>Nom :</strong> ${escapeHtml(entry.name)}</p>
          <p><strong>E-mail :</strong> ${escapeHtml(entry.email)}</p>
          <p><strong>Sujet :</strong> ${escapeHtml(entry.subject)}</p>
          <hr style="border:none;border-top:1px solid #ddd;margin:20px 0" />
          <p style="white-space:pre-wrap">${escapeHtml(entry.message)}</p>
        </div>
      `,
    });
    return { sent: true };
  } catch (error) {
    console.error('[contact] Envoi de l’e-mail impossible :', error.message);
    return { sent: false, reason: 'send-failed' };
  }
}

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

const app = express();
app.disable('x-powered-by');
app.use(cors({ origin: CLIENT_URL.split(',').map((value) => value.trim()) }));
app.use(express.json({ limit: '32kb' }));

// Limitation simple des envois : 6 messages / 15 minutes / IP.
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 6;
const rateBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = (rateBuckets.get(ip) ?? []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  bucket.push(now);
  rateBuckets.set(ip, bucket);
  if (rateBuckets.size > 5000) {
    for (const [key, values] of rateBuckets) {
      if (values.every((timestamp) => now - timestamp >= RATE_WINDOW_MS)) rateBuckets.delete(key);
    }
  }
  return bucket.length > RATE_MAX;
}

let writeQueue = Promise.resolve();

async function persistMessage(entry) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let messages = [];
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) messages = parsed;
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.warn('[contact] Lecture des messages impossible, un nouveau fichier sera créé.');
    }
  }
  messages.push(entry);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'joseph-bebi-portfolio', timestamp: new Date().toISOString() });
});

app.post('/api/contact', async (req, res) => {
  const ip = req.ip ?? req.socket?.remoteAddress ?? 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({
      error: 'Trop de messages envoyés. Merci de réessayer dans quelques minutes.',
    });
  }

  const result = contactSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: result.error.issues[0]?.message ?? 'Données invalides.',
    });
  }

  const entry = {
    id: randomUUID(),
    name: result.data.name,
    email: result.data.email,
    subject: result.data.subject,
    message: result.data.message,
    createdAt: new Date().toISOString(),
  };

  const writePromise = writeQueue.then(() => persistMessage(entry));
  writeQueue = writePromise.catch((error) => {
    console.error('[contact] Échec de l’enregistrement du message :', error.message);
  });

  try {
    await writePromise;
  } catch {
    return res.status(500).json({
      error: 'Le message n’a pas pu être enregistré. Merci de réessayer ou d’écrire par e-mail.',
    });
  }

  // Le message reste persisté dans server/data/messages.json ; l'e-mail est
  // envoyé en parallèle si SMTP_PASS est configuré.
  const emailResult = await sendContactEmail(entry);

  return res.status(201).json({
    ok: true,
    id: entry.id,
    emailSent: emailResult.sent,
    message: 'Message reçu. Merci !',
  });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Route API introuvable.' });
});

app.use((error, _req, res, _next) => {
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Contenu trop volumineux.' });
  }
  if (error instanceof SyntaxError) {
    return res.status(400).json({ error: 'JSON invalide.' });
  }
  console.error('[server] Erreur inattendue :', error?.message ?? error);
  return res.status(500).json({ error: 'Erreur interne du serveur.' });
});

app.listen(PORT, () => {
  console.log(`API contact disponible sur http://localhost:${PORT}/api`);
  console.log(`Origines autorisées : ${CLIENT_URL}`);
});
