const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
    },
});

io.on("connection", (socket) => {

    console.log(`User Connected: ${socket.id}`);

    socket.on("send_message", (data) => {

        console.log(data);

        io.emit("receive_message", data);
    });

    socket.on("disconnect", () => {

        console.log(`User Disconnected: ${socket.id}`);

    });
});

server.listen(5000, () => {

    console.log("Server Running On Port 5000");

});


// const express = require("express")

// const app = express();

// port = 8080;

// app.use(express.json()); //Request handler to parse JSON bodies and use is middleware ehich handles the data

// let nextId = 7; // Initialize nextId to 7 since we have 6 students in the array


// app.get("/", (req, res) => {
//     res.send("Welcome to Server")
// });

// const students = [
//     { id: 1, name: "John Doe", age: 20 },
//     { id: 2, name: "Jane Smith", age: 22 },
//     { id: 3, name: "Mike Johnson", age: 21 },
//     { id: 4, name: "Sarah Williams", age: 19 },
//     { id: 5, name: "Tom", age: 23 },
//     { id: 6, name: "Emma Davis", age: 20 }
// ];

// app.get("/students", (req, res) => {
//     res.json(students);
// });


// //Get student by id
// app.get("/students/:id", (req, res) => {
//     const Id = parseInt(req.params.id);
//     const student = students.find(s => s.id === Id);
//     if (!student) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }
//     res.json(student);
// });


// // search by name 
// app.get("/search/:name", (req, res) => {
//     const searchName = req.params.name.toLowerCase();
//     const student = students.find(s => s.name.toLowerCase() === searchName);
//     if (!student) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }
//     res.json({
//         message: "Student Found",
//         student
//     });
// });

// //Add student 
// app.post("/students", (req, res) => {

//     const { name, course } = req.body;
//     if (!name || !course) {
//         return res.status(400).json({
//             message : "Name and course are required"
//         });
//     }
//     const newStudent = {
//         id : nextId++,
//         name,
//         course 
//     };
//     students.push(newStudent);
//     res.status(201).json({
//         message: "Student added successfully",
//         student : newStudent
//     });
// });

// //Delete student by id
// app.delete("/students/:id", (req, res) => {
//     const Id = parseInt(req.params.id);
//     const studentIndex = students.findIndex(student => student.id === Id);
//     if (studentIndex === -1){
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }
//     const deleteStudent = students.splice(studentIndex, 1);
//     res.json({
//         message : "Student deleted successfully",
//         student : deleteStudent[0]
//     });
// });

// // Put method to update student by id
// app.put("/students/:id", (req,res) => {
//     const Id = parseInt(req.params.id);
//     const [name, course] = req.body;

//     const student = students.find(s => s.id === Id);
//     if (!student) {
//         return req.status(404).json({
//             message : "Student not found"
//     });
//     }

//     if(!name || !course) {
//         return res.status(400).json({
//             message : "Name and course are required"
//         })
//     }
//     student.name = name;
//     student.course = course;

//     res.json({
//         message : "Student updated successfully",
//         student
//     });

// });

// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });