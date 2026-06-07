const { Router } = require('express');
const { success } = require('../lib/response');
const config = require('../config');

const router = Router();

// GET /api/v1/health
router.get('/', (req, res) => {
  return success(res, {
    service: 'getdieted-api',
    version: '2.0.0',
    status: 'healthy',
    timestamp: new Date().toISOString(),
    env: config.nodeEnv,
  });
});

module.exports = router;
