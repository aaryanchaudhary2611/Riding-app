const {RideService} = require('../services');

async function requestRide(req,res){
    console.log(req.body);
        try {
            const ride = await RideService.requestRide({
                userId: req.user.id,
                pickupLocation: req.body.pickupLocation,
                dropLocation: req.body.dropLocation,
                pickupLat: req.body.pickupLat,
                pickupLng: req.body.pickupLng,
                dropLat: req.body.dropLat,
                dropLng: req.body.dropLng,
            })
           return res.status(201).json({
                success: true,
                message: "Ride requested successfully",
                data: ride,
                error: {}
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong",
                data: {},
                error: error.message
            });
        }
}

async function acceptRide(req,res) {
    console.log("body", req.body);
    try {
        const ride = await RideService.acceptRide({
            driverId: req.user.id,
            rideId:req.body.rideId
        });
        return res.status(200).json({
            success:true,
            message: "Ride accepted successfully",
            data: ride
        })
    } catch (error) {
        return res.status(400).json({
            success:false,
            message: "Something went wrong",
            error: error.message
        })
    }
}

async function rejectRide(req,res) {
    try {
        const ride = await RideService.rejectRide({
            driverId: req.user.id,
            rideId: req.body.rideId
        });
        return res.status(200).json({
            success:true,
            message: "Ride rejected",
            data: ride
        })
    } catch (error) {
        return res.status(400).json({
            success:false,
            message: "Something went wrong",
            error: error.message
        })
    }
}

async function startRide(req,res){
    try {
        const ride = await RideService.startRide({rideId:req.body.rideId,driverId:req.user.id});
        return res.json({
            success:true,
            message: "Ride started",
            data: ride
        })
    } catch (error) {
        return res.json({
            success: false,
            message: "Failed to start ride",
            error: error.message
        })
    }
}

async function completeRide(req,res) {
    try {
        const ride = await RideService.completeRide({rideId:req.body.rideId,driverId:req.user.id});

        return res.json({
            success: true,
            message: "Ride completed",
            data: ride
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Failed to complete ride",
            error: error.message
        })
    }
}

async function getRides(req,res) {
    try {
        const ride = await RideService.getRideDetails(req.params.rideId);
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

async function cancelRide(req,res) {
    try {
        const ride = RideService.cancelRide(req.params.rideId,req.user.id);
        return res.json({
          success: true,
          message: "Ride cancelled",
          data: ride  
        })
    } catch (error) {
        return res.json({
            success: false,
            message: "Cancel failed",
            error: error.message
        });
    }
}

async function driverCancelRide(req,res) {
    console.log(req.params.rideId, req.user.id);
    try {
        const ride = await RideService.driverCancelRide(req.params.rideId, req.user.id);
        return res.json({
            success: true,
            message: "Driver cancelled ride",
            data: ride
        })
    } catch (error) {
        return res.json({
            success: false,
            message: "Cancel failed",
            error: error.message
        })
    }
}

async function makePayment(req,res){
try {
        const payment = await RideService.markAsPaid(req.params.rideId, req.user.id);
        return res.json({
            success: true,
            message: "Payment successful",
            data: payment
        })
    } catch (error) {
        return res.json({
            success: false,
            message: "Payment failed",
            error: error.message
        })
    }
}

async function getDriverLocation(req, res) {
    try {
        const response = await RideService.getDriverLocation(req.params.rideId);
        return res.json({
            success: true,
            message: "Driver location fetched",
            data: response
        })
    } catch (error) {
        return res.json({
            success: false,
            message: "Can not fetch driver location",
            error: error.message
        })
    }
}

module.exports = {
    requestRide,
    acceptRide,
    rejectRide,
    startRide,
    completeRide,
    getRides,
    cancelRide,
    driverCancelRide,
    makePayment,
    getDriverLocation
}