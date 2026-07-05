const express = require('express');
const router = express.Router();
const Hall = require('../models/Hall');

router.get('/', async (req, res) => {
  const halls = await Hall.find().sort({ name: 1 });
  res.render('halls/index', { halls });
});

router.get('/new', (req, res) => res.render('halls/new'));

router.post('/', async (req, res) => {
  await Hall.create(req.body);
  res.redirect('/halls');
});

router.get('/:id/edit', async (req, res) => {
  const hall = await Hall.findById(req.params.id);
  res.render('halls/edit', { hall });
});

router.put('/:id', async (req, res) => {
  await Hall.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/halls');
});

router.delete('/:id', async (req, res) => {
  await Hall.findByIdAndDelete(req.params.id);
  res.redirect('/halls');
});

module.exports = router;
