const express = require("express");

const app = express();
const port = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// EJS
app.set("view engine", "ejs");

// Temporary Data Storage
let students = [];

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// GET - Read Students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST - Add Student
app.post("/students", (req, res) => {
    const student = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email,
        course: req.body.course
    };

    students.push(student);
    res.json(student);
});

// PUT - Update Student
app.put("/students/:id", (req, res) => {

    const student = students.find(
        s => s.id == req.params.id
    );

    if(student){
        student.name = req.body.name;
        student.email = req.body.email;
        student.course = req.body.course;
    }

    res.json(student);

});

// DELETE - Remove Student
app.delete("/students/:id", (req, res) => {

    students = students.filter(
        s => s.id != req.params.id
    );

    res.json({message:"Student Deleted"});

});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});