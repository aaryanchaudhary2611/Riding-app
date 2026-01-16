const {DriverService} = require('../services');

async function createDriver(req,res){
    try {
        const user = await DriverService.createDriver({
            name: req.body.name,
            password: req.body.password,
            carNumber: req.body.carNumber,
            phone: req.body.phone
        });
        return res.status(201).json({
            success: true,
            message: "Driver registered successfully",
            data: {user},
            error: {}
        })
    } catch (error) {
         return res.status(500).json({
            success: false,
            message: "Something Wrong",
            data: {},
            error: {error}
        })
    }
}

async function login(req,res) {
    try {
        const user = await DriverService.login({
            phone:req.body.phone,
            password:req.body.password
        });
       return res.status(201).json({
            success: true,
            message: "Driver login successfully",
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

async function goOnline(req,res) {
    try {
        const driver = await DriverService.goOnline(req.user.id);
        return res.json({
            success:true,
            message: "Driver is now online",
            data: driver
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Failed to go online",
            error: error.message
        })
    }
}


async function gooffline(req,res) {
    try {
        const driver = await DriverService.gooffline(req.driver.id);
        return res.json({
            success: true,
            message: "Driver is now offline",
            data: driver
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Failed to go offline",
            error: error.message
        })
    }
}

async function getRides(req,res) {
    try {
        const ride = await DriverService.getDriverRides(req.driver.id);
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

async function updateLocation(req,res){
    console.log(req.body);
    try {
        const response = await DriverService.updateLocation(
            req.driver.id,
            req.body.currentLat,
            req.body.currentLng,
            req.body.rideId
        );
        res.json({
            success: true,
            message: "Location updated",
            data: response
        })
    } catch (error) {
        return res.json({
            success: false,
            message: "Failed",
            error: error.message
        })
    }
}
 


module.exports = {
    createDriver,
    login,
    goOnline,
    gooffline,
    getRides,
    updateLocation
}