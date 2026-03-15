// middleware.js
function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
}

function requireApiKey(req, res, next) {
  const key = req.header('x-api-key');
  if (!key || key !== 'secret') return res.status(401).json({ error: 'Unauthorized' });
  next();
}

module.exports = { logger, requireApiKey };