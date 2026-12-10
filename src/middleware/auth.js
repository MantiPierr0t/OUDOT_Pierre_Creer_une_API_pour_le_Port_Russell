const User = require("../models/User");
async function requireAuth(req, res, next) {
  try {
    const user = req.session.user && await User.findById(req.session.user.id).select("username email");
    if (!user) return res.status(401).json({ message: "Authentification nécessaire." });
    req.session.user = { id: user.id, username: user.username, email: user.email };
    next();
  } catch (error) { next(error); }
}
module.exports = { requireAuth };
