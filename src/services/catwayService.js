const Catway = require("../models/Catway");
const Reservation = require("../models/Reservation");


const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };

async function list(params, body, actor) { return await Catway.find().sort({ catwayNumber: 1 }); 
}

async function get(params, body, actor) {
    const catway = await Catway.findOne({ catwayNumber: Number(params.id) });
    if (!catway) fail(404, "Catway introuvable.");
    return catway;
  
}

async function create(params, body, actor) {
    const { catwayNumber, catwayType, catwayState } = body;
    const catway = await Catway.create({ catwayNumber, catwayType, catwayState });
    return catway;
  
}

async function update(params, body, actor) {
    if (body.catwayNumber !== undefined || body.catwayType !== undefined) {
      fail(400, "Le numéro et le type du catway ne sont pas modifiables.");
    }
    if (typeof body.catwayState !== "string") fail(400, "État obligatoire.");
    const catway = await Catway.findOneAndUpdate(
      { catwayNumber: Number(params.id) },
      { catwayState: body.catwayState },
      { new: true, runValidators: true }
    );
    if (!catway) fail(404, "Catway introuvable.");
    return catway;
  
}

async function remove(params, body, actor) {
    const number = Number(params.id);
    const exists = await Reservation.exists({ catwayNumber: number });
    if (exists) fail(409, "Impossible de supprimer ce catway : des réservations y sont associées.");
    const catway = await Catway.findOneAndDelete({ catwayNumber: number });
    if (!catway) fail(404, "Catway introuvable.");
    return { message: "Catway supprimé." };
  
}

module.exports = { list, get, create, update, remove };
