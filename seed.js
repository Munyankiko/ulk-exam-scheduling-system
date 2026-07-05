require('dotenv').config();
const connectDB = require('./config/db');
const Programme = require('./models/Programme');
const Class = require('./models/Class');
const Module = require('./models/Module');
const Hall = require('./models/Hall');
const Invigilator = require('./models/Invigilator');
const Examination = require('./models/Examination');

async function seed() {
  await connectDB();

  // Clear existing data
  await Promise.all([
    Programme.deleteMany({}), Class.deleteMany({}), Module.deleteMany({}),
    Hall.deleteMany({}), Invigilator.deleteMany({}), Examination.deleteMany({})
  ]);

  // ===== Programmes =====
  const [cot, ir, sd] = await Programme.insertMany([
    { code: 'COT', name: 'Computer Technology' },
    { code: 'IR', name: 'International Relations' },
    { code: 'S/D', name: 'Sociology & Development Studies' }
  ]);

  // ===== Classes =====
  const [y1cot, y2ir, y1sd] = await Class.insertMany([
    { name: 'Y1 COT & LS JAN DAY', programme: cot._id, intake: 'January Intake' },
    { name: 'Y2 IR DAY', programme: ir._id, intake: 'September Intake' },
    { name: 'Y1 S/D SEPT INTAKE', programme: sd._id, intake: 'September Intake' }
  ]);

  // ===== Modules =====
  const [math, english, law] = await Module.insertMany([
    { code: 'MATH101', name: 'Advanced Mathematics', programme: cot._id },
    { code: 'ENG201', name: 'English Skills', programme: ir._id },
    { code: 'LAW101', name: 'Introduction to Law', programme: sd._id }
  ]);

  // ===== Halls =====
  const [hallOne, yearOneHall] = await Hall.insertMany([
    { name: 'HALL ONE', location: 'Main Block', capacity: 500 },
    { name: 'YEAR ONE - EBS Last Floor', location: 'Fac One Building, Left Wing', capacity: 300 }
  ]);

  // ===== Invigilators =====
  const [inv1, inv2, inv3] = await Invigilator.insertMany([
    { name: 'Jean Baptiste Nkurunziza', email: 'jb.nkurunziza@ulk.ac.rw', phone: '0788111222' },
    { name: 'Alice Mukamana', email: 'alice.mukamana@ulk.ac.rw', phone: '0788333444' },
    { name: 'Eric Habimana', email: 'eric.habimana@ulk.ac.rw', phone: '0788555666' }
  ]);

  // ===== Examinations (matching the sample spreadsheet in the brief) =====
  // NOTE: using create() instead of insertMany() so the pre('save') hook
  // (auto-fills day-of-week and default shift start/end times) actually runs.
  await Examination.create([
    {
      date: new Date('2026-06-30'), shift: 'Morning',
      programme: cot._id, class: y1cot._id, module: math._id,
      assessmentType: 'FAT', hall: hallOne._id, roomCapacity: 500,
      numberOfStudents: 120, invigilator: inv1._id
    },
    {
      date: new Date('2026-06-30'), shift: 'Morning',
      programme: ir._id, class: y2ir._id, module: english._id,
      assessmentType: 'CAT', hall: hallOne._id, roomCapacity: 500,
      numberOfStudents: 143, invigilator: inv2._id
    },
    {
      date: new Date('2026-06-30'), shift: 'Morning',
      programme: sd._id, class: y1sd._id, module: law._id,
      assessmentType: 'FAT', hall: hallOne._id, roomCapacity: 500,
      numberOfStudents: 102, invigilator: inv3._id
    },
    {
      date: new Date('2026-06-30'), shift: 'Afternoon',
      programme: cot._id, class: y1cot._id, module: math._id,
      assessmentType: 'FAT', hall: yearOneHall._id, roomCapacity: 300,
      numberOfStudents: 100, invigilator: inv1._id
    },
    {
      date: new Date('2026-07-01'), shift: 'Evening',
      programme: sd._id, class: y1sd._id, module: law._id,
      assessmentType: 'FAT', hall: yearOneHall._id, roomCapacity: 300,
      numberOfStudents: 109, invigilator: inv3._id
    }
  ]);

  console.log('Seed data inserted successfully.');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
