const express = require("express")
const router = express.Router()
const signup = require("../controller/signup-controller");
const login = require("../controller/login-controller");
const account = require("../controller/account-controller");
const authentication  = require("../middleware/authenticate")
const authorization  = require("../middleware/authorize")

router.post("/signup" , signup.signup);
router.post("/login" , login.login);

//secured routes access depend upon roles
router.post("/update-user-profile" , authentication , authorization('admin' , 'super-admin') , account.approveOrRejectUser)
router.get("/get-all-user-profile" , authentication , authorization('admin' , 'super-admin') , account.getAllUserDetails)


