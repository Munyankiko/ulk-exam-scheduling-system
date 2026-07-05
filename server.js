require('dotenv').config();
const express = require('express');
const methodOverride = require('method-override');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

// ===== Middleware =====
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method')); // allows <form> to send PUT/DELETE via ?_method=PUT
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ===== Routes =====
const Examination = require('./models/Examination');
const Hall = require('./models/Hall');
const Invigilator = require('./models/Invigilator');
const Programme = require('./models/Programme');

app.get('/', async (req, res) => {
  const [examCount, hallCount, invigilatorCount, programmeCount] = await Promise.all([
    Examination.countDocuments(),
    Hall.countDocuments(),
    Invigilator.countDocuments(),
    Programme.countDocuments()
  ]);
  res.render('home', {
    title: 'Home',
    stats: { examCount, hallCount, invigilatorCount, programmeCount }
  });
});

app.use('/programmes', require('./routes/programmes'));
app.use('/classes', require('./routes/classes'));
app.use('/modules', require('./routes/modules'));
app.use('/halls', require('./routes/halls'));
app.use('/invigilators', require('./routes/invigilators'));
app.use('/examinations', require('./routes/examinations'));
app.use('/reports', require('./routes/reports'));

// ===== Start =====
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`ULK Exam Scheduling System running at http://localhost:${PORT}`);
  });
});