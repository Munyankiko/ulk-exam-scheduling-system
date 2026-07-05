const express = require('express');
const router = express.Router();
const Programme = require('../models/Programme');

// READ all
router.get('/', async (req, res) => {
  const programmes = await Programme.find().sort({ name: 1 });
  res.render('programmes/index', { programmes });
});

// CREATE form
router.get('/new', (req, res) => res.render('programmes/new'));

// CREATE
router.post('/', async (req, res) => {
  await Programme.create(req.body);
  res.redirect('/programmes');
});

// EDIT form
router.get('/:id/edit', async (req, res) => {
  const programme = await Programme.findById(req.params.id);
  res.render('programmes/edit', { programme });
});

// UPDATE
router.put('/:id', async (req, res) => {
  await Programme.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/programmes');
});

// DELETE
router.delete('/:id', async (req, res) => {
  await Programme.findByIdAndDelete(req.params.id);
  res.redirect('/programmes');
});

module.exports = router;
