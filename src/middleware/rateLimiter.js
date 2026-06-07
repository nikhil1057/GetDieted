const rateLimit = require('express-rate-limit');
const { error, ERR } = require('../lib/response');

// Key: authenticated user ID, fallback to IP
function keyGenerator(req) {
  return req.user?.id || req.ip;
}

// Diet generation — expensive, strict limit
const dietLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  keyGenerator,
  handler: (req, res) => error(res, ERR.RATE_LIMITED, 'Rate limit exceeded. Max 10 plans per hour.', 429),
  standardHeaders: true,
  legacyHeaders: false,
});

// General API — more lenient
const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60,
  keyGenerator,
  handler: (req, res) => error(res, ERR.RATE_LIMITED, 'Too many requests. Try again shortly.', 429),
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { dietLimiter, apiLimiter };
