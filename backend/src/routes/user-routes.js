const express = require('express');
const router = express.Router();
const {UserController} = require('../controllers');
const authenticateUser = require('../middlewares/auth');
router.post('/register',UserController.createUser);
router.post('/login',UserController.login);
router.get("/rides",authenticateUser, UserController.getRides);
module.exports = router;
