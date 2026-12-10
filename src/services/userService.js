const bcrypt = require("bcryptjs");
const User = require("../models/User");


const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };

async function list(params, body, actor) {
    const users = await User.find().select("-password").sort({ username: 1 });
    return users;
  
}

async function get(params, body, actor) {
    const user = await User.findOne({ email: params.email.toLowerCase() }).select("-password");
    if (!user) fail(404, "Utilisateur introuvable.");
    return user;
  
}

async function create(params, body, actor) {
    const { username, email, password } = body;
    if (typeof username !== "string" || typeof email !== "string" || typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
      fail(400, "Nom, email et mot de passe (8 caractères minimum) obligatoires.");
    }
    const user = await User.create({
      username: username.trim(),
      email: email.toLowerCase().trim(),
      password: await bcrypt.hash(password, 12)
    });
    return { username: user.username, email: user.email, _id: user._id };
  
}

async function update(params, body, actor) {
    const updates = {};
    for (const key of ["username", "email", "password"]) {
      if (body[key] !== undefined && typeof body[key] !== "string") fail(400, "Champ invalide.");
    }
    if (body.username) updates.username = body.username.trim();
    if (body.email) updates.email = body.email.toLowerCase().trim();
    if (body.password) {
      if (body.password.length < 8 || Buffer.byteLength(body.password) > 72) fail(400, "Le mot de passe doit contenir au moins 8 caractères.");
      updates.password = await bcrypt.hash(body.password, 12);
    }
    const user = await User.findOneAndUpdate(
      { email: params.email.toLowerCase() }, updates, { new: true, runValidators: true }
    ).select("-password");
    if (!user) fail(404, "Utilisateur introuvable.");
    return user;
  
}

async function remove(params, body, actor) {
    if (params.email.toLowerCase() === actor.email) {
      fail(400, "Vous ne pouvez pas supprimer votre propre compte connecté.");
    }
    const user = await User.findOneAndDelete({ email: params.email.toLowerCase() });
    if (!user) fail(404, "Utilisateur introuvable.");
    return { message: "Utilisateur supprimé." };
  
}

module.exports = { list, get, create, update, remove };
