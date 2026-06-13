// Generate Token :

const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "your_jwt_secret_key";

const login = (req, res) => {
    const { username, password } = req.body;

    if (
        username === "admin" &&
        password === "123"
    ) {
        const token = jwt.sign(
            {
                username
            },
            SECRET_KEY,
            {
                expiresIn: "1h"
            }
        );
        return res.status(200).json({
            success: true,
            token
        });
    }
    res.status(401).json({
        success: false,
        message: "Invalid credentials"
    });
};

module.exports = {
    login
};


