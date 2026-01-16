const {RideRepository} = require('../repositories');
const {DriverRepository} = require('../repositories');
const calculate= require('../utils/helper');
const { getIO } = require('../sockets/socket');
const rideRepository = new RideRepository();
const driverRepository = new DriverRepository(); 

async function requestRide(data){
    const {calculateDistance, calculateFare} = calculate;
        try {
                const distance = calculateDistance(data.pickupLat,data.pickupLng,data.dropLat,data.dropLng);
                const fare = calculateFare(distance);
                console.log(distance,fare);
            const driver = await rideRepository.findNearestDriver(
                data.pickupLat,
                data.pickupLng
            );

            const ride = await rideRepository.create({
            userId: data.userId,
            driverId: driver ? driver.id : null,
            pickupLocation: data.pickupLocation,
            dropLocation: data.dropLocation,
            pickupLat: data.pickupLat,
            pickupLng: data.pickupLng,
            dropLat: data.dropLat,
            dropLng: data.dropLng,
            distance: distance,
            fare: fare

        });
            return ride;
        } catch (error) {
            throw error;   
        }
}

async function acceptRide(data){
        try {
            const ride = await rideRepository.get(data.rideId);
            if(!ride){
                throw new Error("Ride not found");
            }


            if(ride.status!=="REQUESTED"){
                throw new Error("Ride already accepted");
            }

            const driver = await driverRepository.get(data.driverId);
            console.log("driver",driver);
            if(!driver){
                throw new Error("Driver not found");
            }
            if(!driver.isOnline){
                throw new Error("Driver is offline");
            }

            await rideRepository.update(data.rideId, {
                driverId:data.driverId,
                status: "ACCEPTED",
                startedAt: new Date()
            });

            const io = getIO();
            io.to(`ride_${data.rideId}`).emit("rideAccepted", {
                rideId: data.rideId,
                driverId: data.driverId
            });

            const response = await rideRepository.get(data.rideId);
            return response;
        } catch (error) {
            throw error;
        }
} 

async function rejectRide(data) {
    try {
        const ride = await rideRepository.get(data.rideId);
        if(!ride) throw new Error("Ride not found");
        if(ride.driverId!==null && ride.driverId !== data.driverId){
            throw new Error("Another driver is assigned");
        }

        await rideRepository.update(data.rideId, {
            driverId: null,
            status: "REQUESTED"
        })
        const response = await rideRepository.get(data.rideId);
        return response;
    } catch (error) {
        throw error;   
    }
}

async function startRide(data){
    try {
        const ride = await rideRepository.findRide(data.rideId);
        if(!ride){
            throw new Error("Ride not found");
        }
        console.log(ride.driverId," ", data.driverId);
        if(ride.driverId !== data.driverId){
            throw new Error("You are not assigned to this ride");
        }

        if(ride.status !=="ACCEPTED") {
            throw new Error("Ride is not in ACCEPTED state");
        }

        const response = await rideRepository.update({
            status: "IN_PROGRESS",
            startedAt: new Date() 
        }, data.rideId);
        return response;
    } catch (error) {
        throw error;
    }
}

async function completeRide(data) {
    try {
        const ride = await rideRepository.findRide(data.rideId);

        if(!ride){
            throw new Error("Ride not found");
        }

        if(ride.driverId !== data.driverId) {
            throw new Error("You are not assigned to this ride");
        }

        if(ride.status !== "IN_PROGRESS") {
            throw new Error("Ride has not started yet");
        }

        const response = await rideRepository.update({
            status: "COMPLETED",
            completedAt: new Date()
        },data.rideId);
        return response;
    } catch (error) {
        throw error;
    }
}

async function getRideDetails(data) {
    const ride = await rideRepository.getRide(data);
    if(!ride) throw new Error("Ride not found");
    return ride;
}

async function cancelRide(rideId,userId) {
    try {
        const ride = await rideRepository.get(rideId);
        if(!ride) throw new Error("Ride not found");
        if(ride.userId != userId) throw new Error("Not allowed");

        if(ride.status !== "REQUESTED"){
            throw new Error("Can not cancel after driver accepts");
        }
        const response = await rideRepository.update(rideId,{
            status: "CANCELLED",
            cancelledBy:"USER"
        });
        return response[1][0];
    } catch (error) {
        throw error;
    }
}

async function driverCancelRide(rideId, driverId) {
     console.log("id:",rideId,"id:",driverId);
    try {
        const ride = await rideRepository.get(rideId);
        console.log("ride", ride);
        if(!ride) throw new Error("Ride not found");
        if(ride.driverId !== driverId) throw new Error("Not allowed");

        if(ride.status === "COMPLETED") {
            throw new Error("Can not cancel completed ride");
        }
        const response = await rideRepository.update(rideId,{
            status: "CANCELLED",
            cancelledBy: "DRIVER"
        })
        return response;
    } catch (error) {
        throw error;
    }
}

async function completeRide(rideId, driverId) {
    try {
        const ride = await rideRepository.get(rideId);
        if(!ride) throw new Error("Ride not found");
        if(ride.driverId !== driverId) throw new Error("Not allowed");

        const calculatedFare = calculateFare(ride.distance);

        const response = await rideRepository.update(rideId,{
            status: "COMPLETED",
            fare: calculatedFare,
            paymentStatus: "PENDING",
            completedAt: new Date()
        })
        return response;
    } catch (error) {
        throw error;
    }
}

async function markAsPaid(rideId, userId) {
    try {
        const ride = await rideRepository.get(rideId);

        if(ride.userId !== userId) throw new Error("Not allowed");

        const response = await rideRepository.update(rideId,{
            paymentStatus: "PAID"
        })
        return response;
    } catch (error) {
        throw error;
    }
}

async function getDriverLocation(rideId){
    try {
        const ride = await rideRepository.get(rideId);
        const driver = await rideRepository.get(ride.driverId);
        return {
            lat: driver.currentLat,
            lng: driver.currentLng,
            driverId: driver.id
        };
    } catch (error) {
        throw error;
    }
}

module.exports = {
    requestRide,
    acceptRide,
    rejectRide,
    startRide,
    completeRide,
    getRideDetails,
    cancelRide,
    driverCancelRide,
    markAsPaid,
    getDriverLocation
}