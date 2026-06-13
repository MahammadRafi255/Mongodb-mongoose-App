// Create Middleware
const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "your_jwt_secret_key";

const verifyToken = (req, res, next) => {
    const authHeader = req.header("Authorization") || req.header("authorization");
    const tokenHeader = authHeader || req.header("x-access-token") || req.header("token");
    const tokenFromBody = req.body && req.body.token;
    const tokenFromQuery = req.query && req.query.token;
    const rawToken = tokenHeader || tokenFromBody || tokenFromQuery;
    const token = rawToken && rawToken.startsWith("Bearer ")
        ? rawToken.slice(7)
        : rawToken;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "No token provided"
        });
    }
    try {
        const decoded = jwt.verify(
            token,
            SECRET_KEY
        );
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token.'
        });
    }
};

module.exports = verifyToken;