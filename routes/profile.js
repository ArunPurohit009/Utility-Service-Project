const express = require("express");
const router = express.Router();

const profileController = require("../controller/profile-controller");
const authenticateUser = require("../middleware/authenticateUser");
const authorizeRoles = require("../middleware/authorizeRoles");


router.get("profile/:id" ,authenticateUser , profileController.getUserProfileDetails)