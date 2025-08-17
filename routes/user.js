const express = require("express")
const router = express.Router()
const signup = require("../controller/signup-controller");
const login = require("../controller/login-controller");
const authentication  = require("../middleware/authenticate")
const authorization  = require("../middleware/authorize")

router.post("/signup" , signup.signup);
router.post("/login" , login.login);

//secured routes access depend upon roles



