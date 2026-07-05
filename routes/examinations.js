const express = require('express');
const router = express.Router();
const Examination = require('../models/Examination');
const Programme = require('../models/Programme');
const Class = require('../models/Class');
const Module = require('../models/Module');
const Hall = require('../models/Hall');
const Invigilator = require('../models/Invigilator');

// Helper to load all dropdown reference data for the exam form
async function loadFormOptions() {
  const [programmes, classes, modules, halls, invigilators] = await Promise.all([
    Programme.find().sort({ name: 1 }),
    Class.find().sort({ name: 1 }),
    Module.find().sort({ name: 1 }),
    Hall.find().sort({ name: 1 }),
    Invigilator.find().sort({ name: 1 })
  ]);
  return { programmes, classes, modules, halls, invigilators };
}

// ===== READ all + SEARCH/FILTER (timetable view) =====
// Searchable by: day, date, shift, hall, programme, module, invigilator
router.get('/', async (req, res) => {
  const { day, date, shift, hall, programme, module, invigilator } = req.query;
  const filter = {};

  if (day) filter.day = day;
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    filter.date = { $gte: start, $lt: end };
  }
  if (shift) filter.shift = shift;
  if (hall) filter.hall = hall;
  if (programme) filter.programme = programme;
  if (module) filter.module = module;
  if (invigilator) filter.invigilator = invigilator;

  const examinations = await Examination.find(filter)
    .populate('programme class module hall invigilator')
    .sort({ date: 1, shift: 1 });

  const options = await loadFormOptions();

  res.render('examinations/index', { examinations, ...options, query: req.query });
});

// ===== CREATE form =====
router.get('/new', async (req, res) => {
  const options = await loadFormOptions();
  res.render('examinations/new', options);
});

// ===== CREATE =====
router.post('/', async (req, res) => {
  await Examination.create(req.body);
  res.redirect('/examinations');
});

// ===== EDIT form =====
router.get('/:id/edit', async (req, res) => {
  const examination = await Examination.findById(req.params.id);
  const options = await loadFormOptions();
  res.render('examinations/edit', { examination, ...options });
});

// ===== UPDATE =====
router.put('/:id', async (req, res) => {
  await Examination.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
  res.redirect('/examinations');
});

// ===== DELETE =====
router.delete('/:id', async (req, res) => {
  await Examination.findByIdAndDelete(req.params.id);
  res.redirect('/examinations');
});

// ===== Query analysis endpoint (explain()) — MongoDB requirement =====
// Visit /examinations/explain/query to see how MongoDB executes a filtered search
router.get('/explain/query', async (req, res) => {
  const explanation = await Examination.find({ shift: 'Morning' })
    .explain('executionStats');
  res.type('json').send(JSON.stringify(explanation, null, 2));
});

module.exports = router;
