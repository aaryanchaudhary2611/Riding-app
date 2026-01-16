const {UserService} = require('../services');

async function createUser(req,res){
    try {
        const user = await UserService.createUser({
            name: req.body.name,
            password: req.body.password,
            email: req.body.email,
            phone: req.body.phone
        });
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {user},
            error: {}
        })
    } catch (error) {
         return res.status(500).json({
            success: false,
            message: "Something Wrong",
            data: {},
            error: error.message
        })
    }
}

async function login(req,res) {
    try {
        const user = await UserService.login({
            email:req.body.email,
            password:req.body.password
        });
       return res.status(201).json({
            success: true,
            message: "User login successfully",
            data: {user},
            error: {}
        })
    } catch (error) {
         return res.status(500).json({
            success: false,
            message: "Something Wrong",
            data: {},
            error: error.message
        })
    }
}

async function getRides(req,res) {
    try {
        const ride = await UserService.getUserRides(req.user.id);
        return res.json({
            success: true,
            message: "Ride details fetched",
            data: ride
        });
    } catch (error) {
        return res.json({
            success: false,
            message: "Ride not found",
            error: error.message
        });
    }
}

module.exports = {
    createUser,
    login, 
    getRides
}