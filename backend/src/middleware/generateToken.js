const jwt = require('jsonwebtoken');
const User = require('./../user/user.model')
require('dotenv').config()

const JWT_SECRETE = process.env.JWT_SECRETE_KEY;

const generateWebToken = async (userId) => {
    try {
        if(!JWT_SECRETE){
            throw new Error("JWT secret is not defined")
        }

        const user = await User.findById(userId);
        if(!user){
            throw new Error("User not found")
        }

        const token = jwt.sign({
            userId:user._id, role:user.role},
            JWT_SECRETE,
            {expiresIn : "1h"}
        )

        return token;

    } catch (error) {
        console.error("Token generation error:", error.message);
        throw error;
    }
}

module.exports = generateWebToken;