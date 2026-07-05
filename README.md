# ULK Examination Scheduling and Resource Management System

A MongoDB-based system built with **Node.js + Express + Mongoose + EJS** for the
Kigali Independent University (ULK) Advanced Database Management practical project.

---

## What this project demonstrates (mapped to the assignment brief)

| Requirement | Where it lives |
|---|---|
| Database creation, collections, documents | `models/*.js` (Programme, Class, Module, Hall, Invigilator, Examination) |
| CRUD operations | `routes/*.js` — every entity has Create/Read/Update/Delete routes and views |
| Embedded/referenced documents | `Examination` references Programme, Class, Module, Hall, Invigilator via ObjectId |
| Filtering & searching | `/examinations` supports filtering by day, date, shift, hall, programme, module, invigilator |
| Sorting | All list views are sorted (e.g. by date/shift) |
| Aggregation Framework | `routes/reports.js` — hall utilization, invigilator workload, by-programme, by-module |
| Index creation | `models/Examination.js` — indexes on date, shift, hall, programme, module, invigilator + compound index |
| Query analysis via `explain()` | Visit `/examinations/explain/query` after the server is running |
| Application connected to MongoDB | The whole Express app, via Mongoose |

---

## Prerequisites

You already have these installed on your machine (confirmed earlier):
- **Node.js** (comes with `npm`)
- **MongoDB Community Server** (`mongod`) and **mongosh**

If `node` isn't installed, get it from https://nodejs.org (LTS version).

---

## Step 1 — Install dependencies

Open Command Prompt, navigate into the project folder, and run:

```cmd
cd path\to\ulk-exam-system
npm install
```

This installs Express, Mongoose, EJS, dotenv, and method-override.

## Step 2 — Set up your environment file

Copy `.env.example` to `.env`:

```cmd
copy .env.example .env
```

The defaults already point at a local MongoDB (`mongodb://127.0.0.1:27017/ulk_exam_system`) — no changes needed unless you want a different database name or port.

## Step 3 — Start MongoDB

In a **separate** Command Prompt window (leave it running):

```cmd
mongod
```

(If you already created `C:\data\db` and this worked before, it'll just work again the same way.)

## Step 4 — Seed sample data (optional but recommended)

In your project folder, in a **new** Command Prompt window:

```cmd
npm run seed
```

This clears any existing data and inserts sample Programmes, Classes, Modules, Halls, Invigilators, and Examinations — matching the example spreadsheet from the assignment brief (Hall One, Year One EBS, etc.) — so you have something to demo immediately.

## Step 5 — Run the application

```cmd
npm start
```

You should see:
```
MongoDB connected: mongodb://127.0.0.1:27017/ulk_exam_system
ULK Exam Scheduling System running at http://localhost:3000
```

Open your browser to **http://localhost:3000**

---

## Using the system

- **Home page** — links to every module
- **Examinations** — the main timetable, with a search/filter bar (day, date, shift, hall, programme, module, invigilator) and full CRUD
- **Halls / Invigilators / Modules / Programmes / Classes** — supporting reference data, each with full CRUD
- **Reports** — click through to:
  - Daily Timetable (filterable by date)
  - Morning / Afternoon / Evening Shift Timetables
  - Hall Utilization (aggregation)
  - Students per Examination
  - Invigilator Workload (aggregation)
  - Schedule by Programme (aggregation)
  - Schedule by Module (aggregation)

## Viewing query analysis (explain())

With the server running, visit in your browser:
```
http://localhost:3000/examinations/explain/query
```
This returns the raw MongoDB execution plan (`executionStats`) for a filtered query on `shift: "Morning"` — useful to screenshot for your report to show how indexes are used (or not) by the query planner.

You can also run `explain()` directly in `mongosh` for your report:
```javascript
use ulk_exam_system
db.examinations.find({ shift: "Morning" }).explain("executionStats")
```

---

## Adding data manually via mongosh (for your report/demo)

If you want to show raw MongoDB commands (not just the web UI) in your report:

```javascript
use ulk_exam_system
show collections
db.examinations.find().pretty()
db.halls.find()
db.examinations.countDocuments()
```

---

## Development tips

- If you edit code and want auto-restart on save, use `npm run dev` instead of `npm start` (requires `nodemon`, already in devDependencies).
- To reset all data, just re-run `npm run seed`.
- To change the port, edit `PORT` in `.env`.

---

## Project structure

```
ulk-exam-system/
├── config/db.js              MongoDB connection
├── models/                   Mongoose schemas (6 collections)
├── routes/                   Express routes (CRUD + reports)
├── views/                    EJS templates
├── public/css/style.css      Styling
├── seed.js                   Sample data loader
├── server.js                 App entry point
├── package.json
└── .env.example
```

---

## Suggested next steps for your report

1. Screenshot each CRUD screen (list, add form, edit form, delete confirmation) for every collection.
2. Screenshot each report page.
3. Screenshot the `/examinations/explain/query` output and explain what `executionStats` shows (e.g. `IXSCAN` vs `COLLSCAN`, docs examined vs returned).
4. In `mongosh`, run `db.examinations.getIndexes()` and screenshot it — lists all indexes created in `models/Examination.js`.
5. Write up your schema design decisions: why references were used (Programme/Class/Module/Hall/Invigilator are shared across many examinations, so embedding would duplicate data — referencing keeps it normalized, similar to foreign keys in SQL).
