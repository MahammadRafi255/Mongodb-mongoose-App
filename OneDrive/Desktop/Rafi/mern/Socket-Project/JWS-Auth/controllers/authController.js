// Generate Token
const jwt = require("jsonwebtoken");

const Login = (req, res) => {
    const { username, password } = req.body;

    if (
        username === "admin" &&
        password === "12345"
    ) {
        const token = jwt.sign(
            { username 
            },
            "mysecretkey",
            {
                expiresIn: "1h"
            }
        ); 
        return res.json({ 
            token
         });
    }
        res.status(401).json({
             message: "Invalid credentials" 
            });
    };
    module.exports = {
        Login
    };