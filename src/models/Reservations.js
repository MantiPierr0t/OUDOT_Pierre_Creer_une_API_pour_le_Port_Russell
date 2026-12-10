const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
  catwayNumber: { type: Number, required: true, min: 1, validate: Number.isInteger },
  clientName: { type: String, required: true, trim: true },
  boatName: { type: String, required: true, trim: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true }
}, { timestamps: true });

reservationSchema.pre("validate", function(next) {
  if (this.startDate && this.endDate && this.endDate <= this.startDate) {
    this.invalidate("endDate", "La date de fin doit être postérieure à la date de début.");
  }
  next();
});

module.exports = mongoose.model("Reservation", reservationSchema);
