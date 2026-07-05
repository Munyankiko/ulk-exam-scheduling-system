const mongoose = require('mongoose');

const programmeSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, trim: true, uppercase: true },
  name: { type: String, required: true, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Programme', programmeSchema);
