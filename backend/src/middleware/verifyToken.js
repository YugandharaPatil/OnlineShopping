const jwt = require('jsonwebtoken');
const User = require('./../user/user.model')
require('dotenv').config()
const JWT_SECRETE = process.env.JWT_SECRETE_KEY;

const verifyToken = (req, res, next) => {
    try {
        const token = req.cookies.token;
        if(!token){
            return res.status(401).send({message: 'Invalid Token'});
        }

        const decoded = jwt.verify(token, JWT_SECRETE);
        if(!decoded){
            return res.status(401).send({message: "Invalid Token"})
        }

        req.userId = decoded.userId;
        req.role = decoded.role;
        next();
    } catch (error) {
        console.error("Error while verifying token", error);
        res.status(401).send({message: "Error while verifying token"})
    }
}

module.exports = verifyToken;