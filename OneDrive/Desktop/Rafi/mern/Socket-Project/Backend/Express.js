// const http = require("http");
// const cors = require("cors");
// const express = require("express");

// const { Server } = require("socket.io");
// const { Socket } = require("net");

// const app = express();

// app.use(cors());

// const server = http.createServer(app);

// const io = new Server(server, {
//     cors: {
//         origin: "*",
//         methods: ["GET", "POST"]
//     }
// });

// io.on("Connection", (socket) => {
//     console.log("User Connected");
//     socket.on("send Message", (data) => {
//         console.log(data);
//         io.emit("recive message", data)
//     });
// });
// io.on("disconnect", (socket) => {
//     console.log("User Disconnected");
// });

// server.listen(5000, () => {
//     console.log("Server running on Port 5000");
// });


const express = require("express")

const app = express();

port = 8080;

// middleware
app.use(express.json());

let nextId = 4;

app.get("/", (req, res) => {
    res.send("Welcome To Our Session");
})

const students = [
    { id: 1, name: "Roshan Shet", course: "MERN" },
    { id: 2, name: "Rahul Shukla", course: "JAVA" },
    { id: 3, name: "Gupta Sharma", course: "PYTHON" }
];

// Get All Students : http://localhost:8080/students
app.get("/students", (req, res) => {
    res.json(students)
});

// Get Student By ID : http://localhost:8080/students/2
app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }
    res.json(student);
})

//Search Student by Name  : http://localhost:8080/search/Roshan Shet
app.get("/search/:name", (req, res) => {
    const searchName = req.params.name.toLowerCase();
    const student = students.find(s => s.name.toLowerCase() === searchName);
    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }
    res.json({
        message: "Student Found",
        student
    });
});

// Add Student using POST
console.log(req.body);

app.post("/students", (req, res) => {
    const {name , course} = req.body;

    if(!name || !course){
        return res.status(404).json({
            message: "Name and Course are required"
        });
    }
    const newStudent = {
        id: nextId++,
        name,
        course
    };
    students.push(newStudent);
    res.status(201).json({
        message: "Student Added Successfully",
        student : newStudent
    });
});

// http://localhost:8080/students/5
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if(studentIndex === -1){
        return res.status(404).json({
            message: "Student Not Found"
        });
    }
    const deleteStudent = students.splice(studentIndex, 1);
    res.json({
        message: "Student Deleted Successfull",
        student:deleteStudent[0]
    });
});

//PUT Method (Updation)
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { name, course } = req.body;

    const student = students.findIndex(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and Course are required"
        });
    }

    students[student].name = name;
    students[student].course = course;

    res.json({
        message: "Student Updated Successfully",
        student
    });
});

app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
})