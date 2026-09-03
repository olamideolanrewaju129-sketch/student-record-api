const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Grace", email: "grace@example.com" },
  { id: 2, name: "John", email: "john@example.com" }
];

// DELETE a student
app.delete("/api/students/:id", (req, res, next) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    const error = new Error("Invalid student ID");
    error.status = 400;
    return next(error);
  }

  const studentIndex = students.findIndex(student => student.id === id);

  if (studentIndex === -1) {
    const error = new Error("Student not found");
    error.status = 404;
    return next(error);
  }

  students.splice(studentIndex, 1);

  res.json({
    message: "Student deleted successfully"
  });
});

// Centralized error handling
app.use((err, req, res, next) => {
  console.error(err);

  const status = err.status || 500;

  res.status(status).json({
    error: err.message || "Server error"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
