# Student REST API

A simple backend REST API built with Node.js and Express. Student records are stored in an **in-memory array** (no database). Data resets when the server restarts.

## Files

| File | Purpose |
|------|---------|
| `index.js` | The entire API: initial student data, ID generation, all 5 routes, and the server startup. |
| `package.json` | Project info and dependencies (Express). |
| `README.md` | This documentation. |

## How to Run

```bash
npm install
node index.js
```

The server starts on **http://localhost:3000**.

## Student IDs

Every student has a unique ID in the university format **`UGR/XXXXX/18`** (for example `UGR/37158/18`). IDs are stored as **strings** because they contain letters and slashes.

Because the ID contains slashes, it appears in the URL exactly as written:

```
http://localhost:3000/api/students/UGR/37158/18
```

(If your testing tool encodes the slashes as `%2F`, that also works.)

## Initial Students

| ID | Name | Major |
|----|------|-------|
| UGR/37158/18 | Amina | Computer Science |
| UGR/35288/18 | Maria | Mathematics |
| UGR/51898/18 | Sara | Physics |
| UGR/42931/18 | Sifan | Biology |
| UGR/49107/18 | Jamal | Chemistry |
| UGR/46023/18 | Ahmed | Engineering |

## How to Test

Use a browser (for GET requests only), [Postman](https://www.postman.com/), or `curl`. Example commands and responses are shown below.

## Endpoints and Expected JSON Responses

### 1. GET all students — `GET /api/students`

```bash
curl http://localhost:3000/api/students
```

**200 OK**
```json
[
  { "id": "UGR/37158/18", "name": "Amina", "major": "Computer Science" },
  { "id": "UGR/35288/18", "name": "Maria", "major": "Mathematics" },
  { "id": "UGR/51898/18", "name": "Sara", "major": "Physics" },
  { "id": "UGR/42931/18", "name": "Sifan", "major": "Biology" },
  { "id": "UGR/49107/18", "name": "Jamal", "major": "Chemistry" },
  { "id": "UGR/46023/18", "name": "Ahmed", "major": "Engineering" }
]
```

### 2. GET one student — `GET /api/students/UGR/XXXXX/18`

```bash
curl http://localhost:3000/api/students/UGR/35288/18
```

**200 OK**
```json
{ "id": "UGR/35288/18", "name": "Maria", "major": "Mathematics" }
```

**404 Not Found** (if the ID does not exist)
```json
{ "error": "Student not found" }
```

### 3. POST — create a new student — `POST /api/students`

You do **not** provide an ID: the server generates a unique one in the same `UGR/XXXXX/18` format (it checks that the generated ID does not already exist).

```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name": "Hanna", "major": "History"}'
```

**201 Created**
```json
{ "id": "UGR/40570/18", "name": "Hanna", "major": "History" }
```

**400 Bad Request** (if the name is missing)
```json
{ "error": "A student name is required" }
```

### 4. PUT — update an existing student — `PUT /api/students/UGR/XXXXX/18`

```bash
curl -X PUT http://localhost:3000/api/students/UGR/37158/18 \
  -H "Content-Type: application/json" \
  -d '{"major": "Software Engineering"}'
```

**200 OK**
```json
{ "id": "UGR/37158/18", "name": "Amina", "major": "Software Engineering" }
```

**404 Not Found** (if the ID does not exist)
```json
{ "error": "Student not found" }
```

### 5. DELETE — remove a student — `DELETE /api/students/UGR/XXXXX/18`

```bash
curl -X DELETE http://localhost:3000/api/students/UGR/37158/18
```

**200 OK**
```json
{
  "message": "Student deleted",
  "student": { "id": "UGR/37158/18", "name": "Amina", "major": "Software Engineering" }
}
```

**404 Not Found** (if the ID does not exist)
```json
{ "error": "Student not found" }
```

## Important Code Sections (in `index.js`)

- **`app.use(express.json())`** — lets Express read JSON sent in request bodies.
- **`students` array** — the "database". Holds all 6 initial students, each identified by a string ID like `"UGR/37158/18"`.
- **`generateStudentId()`** — creates a unique ID in the `UGR/XXXXX/18` format for new students and checks it does not already exist before using it.
- **Route handlers** — one per operation. Each one finds the student by ID, performs the work, and sends back a JSON response with the correct status code (200, 201, 400, or 404).
- **`app.listen(3000)`** — starts the server on port 3000.
