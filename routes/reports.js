const express = require('express');
const router = express.Router();
const Examination = require('../models/Examination');

// Reports landing page
router.get('/', (req, res) => res.render('reports/index'));

// 1. Daily examination timetable (optionally filter by ?date=YYYY-MM-DD)
router.get('/daily', async (req, res) => {
  const { date } = req.query;
  const filter = {};
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    filter.date = { $gte: start, $lt: end };
  }
  const examinations = await Examination.find(filter)
    .populate('programme class module hall invigilator')
    .sort({ date: 1, shift: 1, hall: 1 });
  res.render('reports/daily', { examinations, date: date || '' });
});

// 2/3/4. Shift timetable (Morning / Afternoon / Evening)
router.get('/shift/:shiftName', async (req, res) => {
  const shiftName = req.params.shiftName;
  const examinations = await Examination.find({ shift: shiftName })
    .populate('programme class module hall invigilator')
    .sort({ date: 1, hall: 1 });
  res.render('reports/shift', { examinations, shiftName });
});

// 5. Hall utilization report (aggregation)
router.get('/hall-utilization', async (req, res) => {
  const results = await Examination.aggregate([
    {
      $group: {
        _id: '$hall',
        totalExams: { $sum: 1 },
        totalStudents: { $sum: '$numberOfStudents' }
      }
    },
    {
      $lookup: {
        from: 'halls',
        localField: '_id',
        foreignField: '_id',
        as: 'hallInfo'
      }
    },
    { $unwind: '$hallInfo' },
    {
      $project: {
        _id: 0,
        hallName: '$hallInfo.name',
        capacity: '$hallInfo.capacity',
        totalExams: 1,
        totalStudents: 1
      }
    },
    { $sort: { totalExams: -1 } }
  ]);
  res.render('reports/hall-utilization', { results });
});

// 6. Number of students per examination
router.get('/students-per-exam', async (req, res) => {
  const examinations = await Examination.find()
    .populate('module class hall')
    .sort({ numberOfStudents: -1 });
  res.render('reports/students-per-exam', { examinations });
});

// 7. Invigilator workload (aggregation)
router.get('/invigilator-workload', async (req, res) => {
  const results = await Examination.aggregate([
    {
      $group: {
        _id: '$invigilator',
        examsAssigned: { $sum: 1 },
        totalStudentsSupervised: { $sum: '$numberOfStudents' }
      }
    },
    {
      $lookup: {
        from: 'invigilators',
        localField: '_id',
        foreignField: '_id',
        as: 'invigilatorInfo'
      }
    },
    { $unwind: '$invigilatorInfo' },
    {
      $project: {
        _id: 0,
        name: '$invigilatorInfo.name',
        email: '$invigilatorInfo.email',
        examsAssigned: 1,
        totalStudentsSupervised: 1
      }
    },
    { $sort: { examsAssigned: -1 } }
  ]);
  res.render('reports/invigilator-workload', { results });
});

// 8. Examination schedule by programme (aggregation)
router.get('/by-programme', async (req, res) => {
  const results = await Examination.aggregate([
    {
      $lookup: {
        from: 'programmes',
        localField: 'programme',
        foreignField: '_id',
        as: 'programmeInfo'
      }
    },
    { $unwind: '$programmeInfo' },
    {
      $group: {
        _id: '$programmeInfo.name',
        totalExams: { $sum: 1 },
        exams: { $push: { date: '$date', shift: '$shift' } }
      }
    },
    { $sort: { _id: 1 } }
  ]);
  res.render('reports/by-programme', { results });
});

// 9. Examination schedule by module (aggregation)
router.get('/by-module', async (req, res) => {
  const results = await Examination.aggregate([
    {
      $lookup: {
        from: 'modules',
        localField: 'module',
        foreignField: '_id',
        as: 'moduleInfo'
      }
    },
    { $unwind: '$moduleInfo' },
    {
      $group: {
        _id: { code: '$moduleInfo.code', name: '$moduleInfo.name' },
        totalExams: { $sum: 1 },
        totalStudents: { $sum: '$numberOfStudents' }
      }
    },
    { $sort: { '_id.code': 1 } }
  ]);
  res.render('reports/by-module', { results });
});

module.exports = router;
