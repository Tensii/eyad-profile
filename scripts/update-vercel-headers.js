const fs = require('fs');

const file = 'vercel.json';
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));

// Security headers
cfg.headers = [
  {
    source: '/(.*)',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
      {
        key: 'Content-Security-Policy',
        value: [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'",
          "form-action 'self'",
          "frame-ancestors 'none'",
          "img-src 'self' data:",
          // Fonts and styles are self-hosted, and Vercel Analytics is served from /_vercel
          "style-src 'self'",
          "script-src 'self'",
          "connect-src 'self'",
          "font-src 'self' data:",
        ].join('; '),
      },
    ],
  },
  {
    // Vite puts a content hash in these filenames, so they never change
    source: '/assets/(.*)',
    headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
  },
];

fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n');
console.log('Updated security headers in', file);
