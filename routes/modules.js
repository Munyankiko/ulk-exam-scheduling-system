const express = require('express');
const router = express.Router();
const Module = require('../models/Module');
const Programme = require('../models/Programme');

router.get('/', async (req, res) => {
  const modules = await Module.find().populate('programme').sort({ name: 1 });
  res.render('modules/index', { modules });
});

router.get('/new', async (req, res) => {
  const programmes = await Programme.find().sort({ name: 1 });
  res.render('modules/new', { programmes });
});

router.post('/', async (req, res) => {
  await Module.create(req.body);
  res.redirect('/modules');
});

router.get('/:id/edit', async (req, res) => {
  const mod = await Module.findById(req.params.id);
  const programmes = await Programme.find().sort({ name: 1 });
  res.render('modules/edit', { mod, programmes });
});

router.put('/:id', async (req, res) => {
  await Module.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/modules');
});

router.delete('/:id', async (req, res) => {
  await Module.findByIdAndDelete(req.params.id);
  res.redirect('/modules');
});

module.exports = router;
