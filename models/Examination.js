const mongoose = require('mongoose');

// Fixed shift definitions required by the assignment brief
const SHIFT_TIMES = {
  Morning: { start: '09:00', end: '11:30' },
  Afternoon: { start: '14:00', end: '16:30' },
  Evening: { start: '18:00', end: '20:30' }
};

const examinationSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  day: { type: String }, // auto-derived from date (e.g. "Tuesday") - set in pre-save hook
  shift: { type: String, enum: ['Morning', 'Afternoon', 'Evening'], required: true },
  startTime: { type: String }, // auto-filled from SHIFT_TIMES unless overridden
  endTime: { type: String },

  programme: { type: mongoose.Schema.Types.ObjectId, ref: 'Programme', required: true },
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  module: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true },

  assessmentType: { type: String, enum: ['CAT', 'FAT', 'Practical'], required: true },

  hall: { type: mongoose.Schema.Types.ObjectId, ref: 'Hall', required: true },
  roomCapacity: { type: Number }, // snapshot of hall capacity at scheduling time
  numberOfStudents: { type: Number, required: true, min: 1 },

  invigilator: { type: mongoose.Schema.Types.ObjectId, ref: 'Invigilator', required: true }
}, { timestamps: true });

// Auto-fill day-of-week and default start/end times before saving
examinationSchema.pre('save', function (next) {
  if (this.date) {
    this.day = new Date(this.date).toLocaleDateString('en-US', { weekday: 'long' });
  }
  if (this.shift && SHIFT_TIMES[this.shift]) {
    if (!this.startTime) this.startTime = SHIFT_TIMES[this.shift].start;
    if (!this.endTime) this.endTime = SHIFT_TIMES[this.shift].end;
  }
  next();
});

// ===== Indexes (Part 4 of MongoDB requirements: index creation) =====
examinationSchema.index({ date: 1 });
examinationSchema.index({ shift: 1 });
examinationSchema.index({ hall: 1 });
examinationSchema.index({ programme: 1 });
examinationSchema.index({ module: 1 });
examinationSchema.index({ invigilator: 1 });
// Compound index: prevents double-booking a hall in the same shift on the same day
examinationSchema.index({ date: 1, shift: 1, hall: 1 });

module.exports = mongoose.model('Examination', examinationSchema);
module.exports.SHIFT_TIMES = SHIFT_TIMES;
