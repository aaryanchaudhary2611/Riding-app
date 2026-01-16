const jwt = require("jsonwebtoken");
const {ServerConfig} = require('../config');

function authenticateDriver(req,res,next){
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        return res.status(401).json({
            success: false,
            message: "Authorization header missing"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token,ServerConfig.SECRET);
        if(decoded.role !=="driver") {
            return res.status(403).json({
                success: false,
                message: "Access denied: Not a driver"
            });
        }
        req.driver = decoded;
        next();
    } catch (error) {
        return res.json({
            success: false,
            message: "Invalid token"
        })
    }
}

module.exports = authenticateDriver;