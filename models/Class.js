const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true }, // e.g. "Y1 COT & LS JAN DAY"
  programme: { type: mongoose.Schema.Types.ObjectId, ref: 'Programme', required: true },
  intake: { type: String, trim: true } // e.g. "January Intake", "September Intake"
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);
