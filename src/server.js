const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config');
const { apiLimiter } = require('./middleware/rateLimiter');
const { error, ERR } = require('./lib/response');

const app = express();

// ── Global middleware ──
app.use(express.json({ limit: '2mb' }));
app.use(cors({ origin: config.allowedOrigins, credentials: true }));
app.set('trust proxy', 1);

// ── API v1 routes ──
app.use('/api/v1', apiLimiter);
app.use('/api/v1/health', require('./routes/health'));
app.use('/api/v1/diet', require('./routes/diet'));
app.use('/api/v1/plans', require('./routes/plans'));
app.use('/api/v1/profile', require('./routes/profile'));
app.use('/api/v1/tdee', require('./routes/tdee'));

// ── Serve static frontend (React build or legacy public) ──
const clientDist = path.join(__dirname, '..', 'client', 'dist')
const publicDir = path.join(__dirname, '..', 'public')
const fs = require('fs')

if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist))
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) return error(res, ERR.NOT_FOUND, 'Endpoint not found', 404)
    res.sendFile(path.join(clientDist, 'index.html'))
  })
} else {
  app.use(express.static(publicDir))
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) return error(res, ERR.NOT_FOUND, 'Endpoint not found', 404)
    res.sendFile(path.join(publicDir, 'index.html'))
  })
}

// ── Global error handler ──
app.use((err, req, res, _next) => {
  console.error('Unhandled error:', err);
  return error(res, ERR.INTERNAL, 'Internal server error', 500);
});

// ── Start server ──
if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`\n🥗 GetDieted API v2 running at http://localhost:${config.port}`);
    console.log(`   Endpoints: /api/v1/health | /api/v1/diet | /api/v1/plans | /api/v1/profile | /api/v1/tdee\n`);
  });
}

module.exports = app;
