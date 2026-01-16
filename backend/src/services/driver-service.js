const {DriverRepository,RideRepository} = require('../repositories');
const bcrypt = require('bcrypt');
const {ServerConfig} = require('../config');
const jwt = require("jsonwebtoken");
const { response } = require('express');
const { getIO } = require('../sockets/socket');
const driverRepository = new DriverRepository();
const rideRepository = new RideRepository();
async function createDriver(data){
        try {
            const hashed = await bcrypt.hash(data.password,+ServerConfig.SALT_ROUND);
            data.password = hashed;
            const user = await driverRepository.create(data);
            return user;
        } catch (error) {
            throw error;
        }
}


async function login(data) {
    try {
        const driver = await driverRepository.getPhone(data.phone);
        console.log("driver",driver);
        if(!driver){
            throw new Error("driver not found");
        }

        const passwordMatch = bcrypt.compareSync(data.password,driver.password);
        if(!passwordMatch) {
            throw new Error("Password not matched");
        }

        const token = jwt.sign({id:driver.id,role:"driver"},
            ServerConfig.SECRET,
            {expiresIn:ServerConfig.EXPIRY}
        );
          return token;  
    } catch (error) {
        throw error;
    }
}

async function goOnline(data){
        try {
            const driver = await driverRepository.update(data.driverId,{isOnline:true});
            if(!driver) throw new Error("Driver not found");
            return driver;
        } catch (error) {
            throw error;
        }
}

async function gooffline(data){
    try {
        const driver = await driverRepository.update(data.driverId,{isOnline: false});
        if(!driver) throw new Error("Driver not found");
        return driver;
    } catch (error) {
        throw error;
    }
}

async function getDriverRides(driverId){
    try {
        const ride = await driverRepository.getAssignedRides(driverId);
        return ride;
    } catch (error) {
        throw error;
    }
}

async function updateLocation(driverId, lat, lng, rideId) {
    try {
        const response = await driverRepository.update(driverId, {
            currentLat: lat,
            currentLng: lng
        });

        const io = getIO();
        if(rideId){
            io.to(`ride_${rideId}`).emit("locationUpdated",{
                driverId,
                lat,
                lng
            });
        }
        return response;
    } catch (error) {
        throw error;
    }
}

module.exports = {
    createDriver,
    login,
    goOnline,
    gooffline,
    getDriverRides,
    updateLocation
}