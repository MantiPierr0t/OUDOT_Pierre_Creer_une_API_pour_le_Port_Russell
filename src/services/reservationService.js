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


const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };

async function list(params, body, actor) {
    const number = Number(params.id);
    if (!(await catwayExists(number))) fail(404, "Catway introuvable.");
    return await Reservation.find({ catwayNumber: number }).sort({ startDate: 1 });
  
}

async function get(params, body, actor) {
    const reservation = await Reservation.findOne({ _id: params.idReservation, catwayNumber: Number(params.id) });
    if (!reservation) fail(404, "Réservation introuvable.");
    return reservation;
  
}

async function create(params, body, actor) {
    const number = Number(params.id);
    if (!(await catwayExists(number))) fail(404, "Catway introuvable.");
    const { clientName, boatName, startDate, endDate } = body;
    const reservation = new Reservation({ clientName, boatName, startDate, endDate, catwayNumber: number });
    await reservation.validate();
    if (await overlaps(reservation)) fail(409, "Ce catway est déjà réservé sur cette période.");
    await reservation.save();
    return reservation;
  
}

async function update(params, body, actor) {
    const number = Number(params.id);
    if (!/^[a-f0-9]{24}$/i.test(params.idReservation || "")) fail(400, "Identifiant de réservation invalide.");
    if (body.catwayNumber && Number(body.catwayNumber) !== number) {
      fail(400, "Le numéro du catway est défini par l'URL.");
    }
    const reservation = await Reservation.findOne({ _id: params.idReservation, catwayNumber: number });
    if (!reservation) fail(404, "Réservation introuvable.");
    for (const key of ["clientName", "boatName", "startDate", "endDate"]) {
      if (body[key] !== undefined) reservation[key] = body[key];
    }
    await reservation.validate();
    if (await overlaps(reservation)) fail(409, "Ce catway est déjà réservé sur cette période.");
    await reservation.save();
    return reservation;
  
}

async function remove(params, body, actor) {
    const reservation = await Reservation.findOneAndDelete({ _id: params.idReservation, catwayNumber: Number(params.id) });
    if (!reservation) fail(404, "Réservation introuvable.");
    return { message: "Réservation supprimée." };
  
}

module.exports = { list, get, create, update, remove };
