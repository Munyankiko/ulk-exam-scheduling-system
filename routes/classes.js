const express = require('express');
const router = express.Router();
const Class = require('../models/Class');
const Programme = require('../models/Programme');

router.get('/', async (req, res) => {
  const classes = await Class.find().populate('programme').sort({ name: 1 });
  res.render('classes/index', { classes });
});

router.get('/new', async (req, res) => {
  const programmes = await Programme.find().sort({ name: 1 });
  res.render('classes/new', { programmes });
});

router.post('/', async (req, res) => {
  await Class.create(req.body);
  res.redirect('/classes');
});

router.get('/:id/edit', async (req, res) => {
  const cls = await Class.findById(req.params.id);
  const programmes = await Programme.find().sort({ name: 1 });
  res.render('classes/edit', { cls, programmes });
});

router.put('/:id', async (req, res) => {
  await Class.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/classes');
});

router.delete('/:id', async (req, res) => {
  await Class.findByIdAndDelete(req.params.id);
  res.redirect('/classes');
});

module.exports = router;
