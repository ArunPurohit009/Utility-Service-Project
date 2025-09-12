const express = require("express");
const router = express.Router();

const utilityController = require("../controller/utility-controller");
const authenticateUser = require("../middleware/authenticateUser");
const authorizeRoles = require("../middleware/authorizeRoles");

router.get(
  "/services",
  authenticateUser,authorizeRoles('admin' , 'super-admin' , 'customer'),
  utilityController.getAllUtilityServices
);
router.get(
  "/persons",
  authenticateUser,authorizeRoles('admin' , 'super-admin' , 'customer'),
  utilityController.getAllUtilityPersonList
);

router.post(
  "/person/details",
  authenticateUser,authorizeRoles('admin' , 'super-admin' , 'customer'),
  utilityController.getUtilityPersonDetails
);

module.exports = router;
