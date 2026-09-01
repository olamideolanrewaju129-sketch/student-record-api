require("dotenv").config();

const express = require("express")
const app = express()

app.use(express.json());

let students = []

app.post("/api/students", (req, res) => {

    const {name, age, email, department} = req.body

    if (!name || !age || !email || !department) {
        return res.status(400).json({error: "name, age, email and department are all required."});
    };

    const newStudent = {
        id: students.length + 1,
        name,
        age,
        email,
        department
    }

    students.push(newStudent);
    res.status(201).json(newStudent);

});



const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


