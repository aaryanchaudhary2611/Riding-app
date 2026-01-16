const {UserRepository} = require('../repositories');
const bcrypt = require('bcrypt');
const {ServerConfig} = require('../config');
const jwt = require("jsonwebtoken");
const userRepository = new UserRepository();

async function createUser(data){
        try {
            const hashed = await bcrypt.hash(data.password,+ServerConfig.SALT_ROUND);
            data.password = hashed;
            const user = await userRepository.create(data);
            return user;
        } catch (error) {
            throw error;
        }
}


async function login(data) {
    try {
        const user = await userRepository.getEmailById(data.email);
        if(!user){
            throw new Error("user not found");
        }

        const passwordMatch = bcrypt.compareSync(data.password,user.password);
        if(!passwordMatch) {
            throw new Error("Password not matched");
        }


        const token = jwt.sign({id:user.id,role:"user"},
            ServerConfig.SECRET,
            {expiresIn:ServerConfig.EXPIRY}
        );
          return token;  
    } catch (error) {
        throw error;
    }
}

async function getUserRides(userId) {
    const rides = await userRepository.getUserRides(userId);
    return rides;
}


module.exports = {
    createUser,
    login,
    getUserRides
}