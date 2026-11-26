import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';
import {sendResendEmail, type ContactPayload} from './src/api/contact.ts';

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({limit: '10kb'}));

app.post('/api/contact', async (req, res) => {
  const {name, email, subject, message} = (req.body ?? {}) as Record<string, unknown>;

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    !subject.trim() ||
    message.trim().length < 10
  ) {
    res.status(400).json({error: 'Please provide valid contact form details.'});
    return;
  }

  const payload: ContactPayload = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  try {
    await sendResendEmail(payload);
    res.status(200).json({success: true});
  } catch (error) {
    console.error('Failed to send contact email through Resend:', error);
    res.status(502).json({error: 'Message delivery failed. Please try again later.'});
  }
});

async function startServer() {
  const production = process.env.NODE_ENV === 'production' || process.argv.includes('--production');

  if (production) {
    const dist = path.join(root, 'dist');
    app.use(express.static(dist));
    app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  } else {
    const vite = await createServer({
      configFile: path.join(root, 'vite.config.ts'),
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Portfolio server listening on port ${port}`);
  });
}

startServer().catch((error: unknown) => {
  console.error('Failed to start portfolio server:', error);
  process.exitCode = 1;
});
