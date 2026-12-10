const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

router.get("/", async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ username: 1 });
    res.json(users);
  } catch (error) { next(error); }
});

router.get("/:email", async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.params.email.toLowerCase() }).select("-password");
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable." });
    res.json(user);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    if (typeof username !== "string" || typeof email !== "string" || typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
      return res.status(400).json({ message: "Nom, email et mot de passe (8 caractères minimum) obligatoires." });
    }
    const user = await User.create({
      username: username.trim(),
      email: email.toLowerCase().trim(),
      password: await bcrypt.hash(password, 12)
    });
    res.status(201).json({ username: user.username, email: user.email, _id: user._id });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Email déjà utilisé." });
    next(error);
  }
});

router.put("/:email", async (req, res, next) => {
  try {
    const updates = {};
    for (const key of ["username", "email", "password"]) {
      if (req.body[key] !== undefined && typeof req.body[key] !== "string") return res.status(400).json({ message: "Champ invalide." });
    }
    if (req.body.username) updates.username = req.body.username.trim();
    if (req.body.email) updates.email = req.body.email.toLowerCase().trim();
    if (req.body.password) {
      if (req.body.password.length < 8 || Buffer.byteLength(req.body.password) > 72) return res.status(400).json({ message: "Le mot de passe doit contenir au moins 8 caractères." });
      updates.password = await bcrypt.hash(req.body.password, 12);
    }
    const user = await User.findOneAndUpdate(
      { email: req.params.email.toLowerCase() }, updates, { new: true, runValidators: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable." });
    res.json(user);
  } catch (error) { next(error); }
});

router.delete("/:email", async (req, res, next) => {
  try {
    if (req.params.email.toLowerCase() === req.session.user.email) {
      return res.status(400).json({ message: "Vous ne pouvez pas supprimer votre propre compte connecté." });
    }
    const user = await User.findOneAndDelete({ email: req.params.email.toLowerCase() });
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable." });
    res.json({ message: "Utilisateur supprimé." });
  } catch (error) { next(error); }
});

module.exports = router;
