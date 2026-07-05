const express = require('express');
const router = express.Router();
const Invigilator = require('../models/Invigilator');

router.get('/', async (req, res) => {
  const invigilators = await Invigilator.find().sort({ name: 1 });
  res.render('invigilators/index', { invigilators });
});

router.get('/new', (req, res) => res.render('invigilators/new'));

router.post('/', async (req, res) => {
  await Invigilator.create(req.body);
  res.redirect('/invigilators');
});

router.get('/:id/edit', async (req, res) => {
  const invigilator = await Invigilator.findById(req.params.id);
  res.render('invigilators/edit', { invigilator });
});

router.put('/:id', async (req, res) => {
  await Invigilator.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/invigilators');
});

router.delete('/:id', async (req, res) => {
  await Invigilator.findByIdAndDelete(req.params.id);
  res.redirect('/invigilators');
});

module.exports = router;
