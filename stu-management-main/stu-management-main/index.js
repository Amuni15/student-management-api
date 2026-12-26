// Student REST API — Node.js + Express
// Run with: node index.js

const express = require("express");
const app = express();

// Middleware so Express can read JSON request bodies
app.use(express.json());

// ---------------- Initial student data (stored in memory) ----------------
// IDs are strings in the university format UGR/XXXXX/18 (they contain
// letters and slashes, so they must never be treated as numbers).
let students = [
  { id: "UGR/37158/18", name: "Amina", major: "Computer Science" },
  { id: "UGR/35288/18", name: "Maria", major: "Mathematics" },
  { id: "UGR/51898/18", name: "Sara", major: "Physics" },
  { id: "UGR/42931/18", name: "Sifan", major: "Biology" },
  { id: "UGR/49107/18", name: "Jamal", major: "Chemistry" },
  { id: "UGR/46023/18", name: "Ahmed", major: "Engineering" },
];

// Generates a unique university-style ID in the UGR/XXXXX/18 format.
// It picks a random 5-digit number and checks it does not already exist.
function generateStudentId() {
  let newId;
  do {
    const number = Math.floor(10000 + Math.random() * 90000);
    newId = `UGR/${number}/18`;
  } while (students.some((s) => s.id === newId));
  return newId;
}

// The student IDs contain slashes, so the part after /api/students/
// can span several URL segments. These helpers turn it back into a
// single ID string (works with both UGR/37158/18 and UGR%2F37158%2F18).
function getIdFromRequest(req) {
  return req.params.splat.join("/");
}

function findStudent(req) {
  const id = getIdFromRequest(req);
  return students.find((s) => s.id === id);
}

// ---------------- Routes ----------------

// 1) GET all students
app.get("/api/students", (req, res) => {
  res.status(200).json(students);
});

// 2) GET one student by ID
app.get("/api/students/*splat", (req, res) => {
  const student = findStudent(req);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.status(200).json(student);
});

// 3) POST — create a new student (the ID is generated automatically)
app.post("/api/students", (req, res) => {
  const { name, major } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "A student name is required" });
  }

  const newStudent = {
    id: generateStudentId(),
    name: name.trim(),
    major: major ? major.trim() : "Undeclared",
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// 4) PUT — update an existing student
app.put("/api/students/*splat", (req, res) => {
  const student = findStudent(req);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  const { name, major } = req.body;

  if (name !== undefined) {
    if (!name || typeof name !== "string") {
      return res.status(400).json({ error: "Student name must be a non-empty string" });
    }
    student.name = name.trim();
  }

  if (major !== undefined) {
    student.major = typeof major === "string" ? major.trim() : student.major;
  }

  res.status(200).json(student);
});

// 5) DELETE — remove a student
app.delete("/api/students/*splat", (req, res) => {
  const student = findStudent(req);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  students = students.filter((s) => s.id !== student.id);
  res.status(200).json({ message: "Student deleted", student: student });
});

// ---------------- Start the server ----------------
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
