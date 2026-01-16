const express = require('express');
const router = express.Router();
const {DriverController} = require('../controllers');
const authenticateUser = require('../middlewares/auth');
const authenticateDriver = require("../middlewares/auth-driver")
router.post('/register',DriverController.createDriver);
router.post("/login",DriverController.login);
router.patch("/online",authenticateDriver,DriverController.goOnline);
router.patch("/offline",authenticateDriver,DriverController.gooffline);
router.get("/rides",authenticateDriver,DriverController.getRides);
router.post("/location",authenticateDriver,DriverController.updateLocation);
module.exports = router;