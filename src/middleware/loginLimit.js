const attempts = new Map();
const windowMs = 15 * 60 * 1000;
const cleanup = setInterval(() => {
  for (const [key, value] of attempts) if (value.until <= Date.now()) attempts.delete(key);
}, windowMs);
cleanup.unref();
function limitLogin(req, res, next) {
  const key = req.ip;
  let entry = attempts.get(key);
  if (!entry || entry.until <= Date.now()) entry = { count: 0, until: Date.now() + windowMs };
  if (entry.count >= 10) return res.status(429).json({ message: "Trop de tentatives. Réessayez dans 15 minutes." });
  entry.count++;
  attempts.set(key, entry);
  next();
}

module.exports = { limitLogin, reset: ip => attempts.delete(ip) };
