const mongoose = require('mongoose');
// dns.setServers(["8.8.8.8", "8.8.4.4"]);
mongoose.connect('mongodb+srv://shaikmahammadrafi255_db_user:Rafi12345@mern.y9t1frm.mongodb.net/?appName=MERN')
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log(err);
    });
    
    const Student  = require('./models/Student');

    async function createStudent(){
        const studentData = new Student({
            name: "Rafi",
            age: 100,
            course: "MERN"
        });
       const result = await studentData.save();
        console.log(result);
    }   

createStudent();