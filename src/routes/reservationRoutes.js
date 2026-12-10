const router = require("express").Router();
const Reservation = require("../models/Reservation");
const Catway = require("../models/Catway");

// Contrôle des chevauchements : le jour de départ peut être le jour d'arrivée suivant.
async function overlaps(reservation) {
  return Reservation.exists({ catwayNumber: reservation.catwayNumber,
    _id: { $ne: reservation._id }, startDate: { $lt: reservation.endDate }, endDate: { $gt: reservation.startDate } });
}
async function catwayExists(number) {
  return Catway.exists({ catwayNumber: Number(number) });
}

router.get("/:id/reservations", async (req, res, next) => {
  try {
    const number = Number(req.params.id);
    if (!(await catwayExists(number))) return res.status(404).json({ message: "Catway introuvable." });
    res.json(await Reservation.find({ catwayNumber: number }).sort({ startDate: 1 }));
  } catch (error) { next(error); }
});

router.get("/:id/reservations/:idReservation", async (req, res, next) => {
  try {
    const reservation = await Reservation.findOne({ _id: req.params.idReservation, catwayNumber: Number(req.params.id) });
    if (!reservation) return res.status(404).json({ message: "Réservation introuvable." });
    res.json(reservation);
  } catch (error) { next(error); }
});

router.post("/:id/reservations", async (req, res, next) => {
  try {
    const number = Number(req.params.id);
    if (!(await catwayExists(number))) return res.status(404).json({ message: "Catway introuvable." });
    const { clientName, boatName, startDate, endDate } = req.body;
    const reservation = new Reservation({ clientName, boatName, startDate, endDate, catwayNumber: number });
    await reservation.validate();
    if (await overlaps(reservation)) return res.status(409).json({ message: "Ce catway est déjà réservé sur cette période." });
    await reservation.save();
    res.status(201).json(reservation);
  } catch (error) { next(error); }
});

router.put("/:id/reservations/:idReservation", async (req, res, next) => {
  try {
    const number = Number(req.params.id);
    if (req.body.catwayNumber && Number(req.body.catwayNumber) !== number) {
      return res.status(400).json({ message: "Le numéro du catway est défini par l'URL." });
    }
    const reservation = await Reservation.findOne({ _id: req.params.idReservation, catwayNumber: number });
    if (!reservation) return res.status(404).json({ message: "Réservation introuvable." });
    for (const key of ["clientName", "boatName", "startDate", "endDate"]) {
      if (req.body[key] !== undefined) reservation[key] = req.body[key];
    }
    await reservation.validate();
    if (await overlaps(reservation)) return res.status(409).json({ message: "Ce catway est déjà réservé sur cette période." });
    await reservation.save();
    res.json(reservation);
  } catch (error) { next(error); }
});

router.delete("/:id/reservations/:idReservation", async (req, res, next) => {
  try {
    const reservation = await Reservation.findOneAndDelete({ _id: req.params.idReservation, catwayNumber: Number(req.params.id) });
    if (!reservation) return res.status(404).json({ message: "Réservation introuvable." });
    res.json({ message: "Réservation supprimée." });
  } catch (error) { next(error); }
});

module.exports = router;
