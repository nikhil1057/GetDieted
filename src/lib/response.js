function success(res, data, meta = {}, status = 200) {
  return res.status(status).json({ status: 'success', data, meta });
}

function error(res, code, message, status = 400) {
  return res.status(status).json({ status: 'error', code, message });
}

// Standard error codes
const ERR = {
  VALIDATION: 'VALIDATION_ERROR',
  AUTH: 'AUTH_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  RATE_LIMITED: 'RATE_LIMITED',
  UPSTREAM: 'UPSTREAM_ERROR',
  INTERNAL: 'INTERNAL_ERROR',
};

module.exports = { success, error, ERR };
