const router = require("express").Router();
const Catway = require("../models/Catway");
const Reservation = require("../models/Reservation");

router.get("/", async (req, res, next) => {
  try { res.json(await Catway.find().sort({ catwayNumber: 1 })); }
  catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const catway = await Catway.findOne({ catwayNumber: Number(req.params.id) });
    if (!catway) return res.status(404).json({ message: "Catway introuvable." });
    res.json(catway);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { catwayNumber, catwayType, catwayState } = req.body;
    const catway = await Catway.create({ catwayNumber, catwayType, catwayState });
    res.status(201).json(catway);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Ce numéro de catway existe déjà." });
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (req.body.catwayNumber !== undefined || req.body.catwayType !== undefined) {
      return res.status(400).json({ message: "Le numéro et le type du catway ne sont pas modifiables." });
    }
    if (typeof req.body.catwayState !== "string") return res.status(400).json({ message: "État obligatoire." });
    const catway = await Catway.findOneAndUpdate(
      { catwayNumber: Number(req.params.id) },
      { catwayState: req.body.catwayState },
      { new: true, runValidators: true }
    );
    if (!catway) return res.status(404).json({ message: "Catway introuvable." });
    res.json(catway);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const number = Number(req.params.id);
    const exists = await Reservation.exists({ catwayNumber: number });
    if (exists) return res.status(409).json({ message: "Impossible de supprimer ce catway : des réservations y sont associées." });
    const catway = await Catway.findOneAndDelete({ catwayNumber: number });
    if (!catway) return res.status(404).json({ message: "Catway introuvable." });
    res.json({ message: "Catway supprimé." });
  } catch (error) { next(error); }
});

module.exports = router;
