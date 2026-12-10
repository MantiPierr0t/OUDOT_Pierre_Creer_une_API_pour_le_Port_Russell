const mongoose = require("mongoose");

const catwaySchema = new mongoose.Schema({
  catwayNumber: { type: Number, required: true, unique: true, min: 1, validate: Number.isInteger },
  catwayType: { type: String, required: true, enum: ["long", "short"] },
  catwayState: { type: String, required: true, trim: true, minlength: 2 }
}, { timestamps: true });

module.exports = mongoose.model("Catway", catwaySchema);
