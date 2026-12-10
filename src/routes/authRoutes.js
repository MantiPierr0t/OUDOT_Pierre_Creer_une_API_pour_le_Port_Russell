const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// L'inscription publique est désactivée. Utiliser npm run create-user.
router.post("/register", (req, res) => res.status(403).json({ message: "Inscription publique désactivée." }));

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

router.post("/login", limitLogin, async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== "string" || typeof password !== "string") return res.status(400).json({ message: "Identifiants invalides." });
    const user = await User.findOne({ email: String(email || "").toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }
    await new Promise((resolve, reject) => req.session.regenerate(err => err ? reject(err) : resolve()));
    attempts.delete(req.ip);
    req.session.user = { id: user._id.toString(), username: user.username, email: user.email };
    res.json({ message: "Connexion réussie.", user: req.session.user });
  } catch (error) { next(error); }
});

router.get("/me", require("../middleware/auth").requireAuth, (req, res) => {
  if (!req.session.user) return res.status(401).json({ message: "Non connecté." });
  res.json({ user: req.session.user });
});

router.get("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie("connect.sid");
    res.json({ message: "Déconnexion réussie." });
  });
});

module.exports = router;
