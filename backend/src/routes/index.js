const express = require('express');
const router = express.Router();
const routerUser = require('./user-routes');
const routerDriver = require('./driver-routes');
const routerRide = require('./ride-routes');
router.use("/users",routerUser);
router.use("/drivers",routerDriver);
router.use("/rides",routerRide);
module.exports = router;