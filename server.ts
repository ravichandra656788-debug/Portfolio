import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express, { Request, Response, NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

// Server-side Contact Inquiry Store with Self-Service Deletion Token
interface ContactInquiryRecord {
  referenceId: string;
  deletionTokenHash: Buffer;
  deletionSalt: Buffer;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  createdAt: string;
}
const inquiriesStore = new Map<string, ContactInquiryRecord>();

// IP-based Rate Limiter
interface RateBucket {
  count: number;
  resetAt: number;
}
const inquiryRateMap = new Map<string, RateBucket>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown-ip';
}

function checkRateLimit(
  store: Map<string, RateBucket>,
  key: string,
  maxAttempts: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = store.get(key);
  if (!existing || now > existing.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= maxAttempts) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizePlainText(input: unknown, maxLength: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Production Security Headers
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
    res.setHeader(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains'
    );
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';"
    );
    next();
  });

  // Block Direct Exposure of Internal Dotfiles, .env, .git, or resume PDFs
  app.use((req: Request, res: Response, next: NextFunction) => {
    const lowerPath = req.path.toLowerCase();
    if (
      lowerPath.includes('/.env') ||
      lowerPath.includes('/.git') ||
      lowerPath.endsWith('/resume.pdf') ||
      lowerPath.includes('ravichandra_h_resume')
    ) {
      res.status(404).json({
        error: 'Resource not found.',
      });
      return;
    }
    next();
  });

  // Strict Same-Origin & Custom Header Verification on Mutating API Requests
  app.use('/api', (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
      const requestedWith = req.headers['x-requested-with'];
      if (requestedWith !== 'XMLHttpRequest') {
        res.status(403).json({
          error: 'Forbidden: Missing required security verification header.',
        });
        return;
      }

      const origin = req.headers.origin;
      const host = req.headers['x-forwarded-host'] || req.headers.host;
      if (origin && host) {
        try {
          const originHost = new URL(origin).host;
          const expectedHost = Array.isArray(host) ? host[0] : host.split(',')[0].trim();
          if (originHost !== expectedHost) {
            res.status(403).json({
              error: 'Forbidden: Cross-origin mutation rejected.',
            });
            return;
          }
        } catch {
          res.status(403).json({ error: 'Forbidden: Invalid Origin header.' });
          return;
        }
      }
    }
    next();
  });

  // Protected Server-Side Contact Inquiry Submission
  app.post('/api/contact-inquiry', (req: Request, res: Response) => {
    const clientIp = getClientIp(req);
    const rate = checkRateLimit(
      inquiryRateMap,
      `inquiry:${clientIp}`,
      5,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      res.status(429).json({
        error: `Too many messages sent from this IP. Please try again in ${rate.retryAfterSec} seconds.`,
      });
      return;
    }

    const senderName = sanitizePlainText(req.body?.senderName, 80);
    const senderEmail = sanitizePlainText(req.body?.senderEmail, 120);
    const subject = sanitizePlainText(req.body?.subject, 120);
    const message = sanitizePlainText(req.body?.message, 1500);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!senderName || senderName.length < 2) {
      res.status(400).json({ error: 'Please provide your name (at least 2 characters).' });
      return;
    }
    if (!senderEmail || !emailRegex.test(senderEmail)) {
      res.status(400).json({ error: 'Please provide a valid return email address.' });
      return;
    }
    if (!subject || subject.length < 3) {
      res.status(400).json({ error: 'Please provide a clear subject line.' });
      return;
    }
    if (!message || message.length < 10) {
      res.status(400).json({
        error: 'Please enter a message of at least 10 characters.',
      });
      return;
    }

    const referenceId = 'INQ-' + crypto.randomBytes(6).toString('hex').toUpperCase();
    const deletionToken = crypto.randomBytes(16).toString('hex');
    const deletionSalt = crypto.randomBytes(16);
    const deletionTokenHash = crypto.scryptSync(deletionToken, deletionSalt, 64);

    inquiriesStore.set(referenceId, {
      referenceId,
      deletionTokenHash,
      deletionSalt,
      senderName,
      senderEmail,
      subject,
      message,
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({
      status: 'delivered',
      referenceId,
      deletionToken,
      createdAt: new Date().toISOString(),
      notice:
        'Your inquiry has been securely recorded. You can erase this submission at any time.',
    });
  });

  // Self-Service Data Deletion Flow
  app.delete('/api/contact-inquiry/:referenceId', (req: Request, res: Response) => {
    const referenceId = sanitizePlainText(req.params.referenceId, 32);
    const deletionToken =
      typeof req.body?.deletionToken === 'string' ? req.body.deletionToken.trim() : '';

    const record = inquiriesStore.get(referenceId);
    if (!record || !deletionToken) {
      res.status(404).json({
        error: 'Inquiry not found or invalid deletion key provided.',
      });
      return;
    }

    const candidateHash = crypto.scryptSync(deletionToken, record.deletionSalt, 64);
    if (!crypto.timingSafeEqual(record.deletionTokenHash, candidateHash)) {
      res.status(403).json({
        error: 'Invalid deletion key for this inquiry reference ID.',
      });
      return;
    }

    inquiriesStore.delete(referenceId);
    res.json({
      deleted: true,
      referenceId,
      message: 'Your submitted inquiry data has been permanently erased from the server.',
    });
  });

  // Mount Vite Dev Server or Production Static Build
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Generic Error Handler with Correlation ID
  app.use((_err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const correlationId = 'ERR-' + crypto.randomBytes(4).toString('hex').toUpperCase();
    res.status(500).json({
      error: 'An unexpected server error occurred.',
      correlationId,
    });
  });

  app.listen(PORT, '0.0.0.0', () => {
    process.stdout.write(`Portfolio server listening on port ${PORT}\n`);
  });
}

startServer();
