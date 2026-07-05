const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, trim: true, uppercase: true },
  name: { type: String, required: true, trim: true },
  programme: { type: mongoose.Schema.Types.ObjectId, ref: 'Programme', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Module', moduleSchema);
