const mongoose = require('mongoose');

const hallSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true }, // e.g. "HALL ONE"
  location: { type: String, trim: true }, // e.g. "EBS Last Floor of Fac One Building Left Wing"
  capacity: { type: Number, required: true, min: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Hall', hallSchema);
