const express = require("express");
const router = express.Router();

const utilityController = require("../controller/utility-controller");
const authenticateUser = require("../middleware/authenticateUser");
const authorizeRoles = require("../middleware/authorizeRoles");
const cacheMiddleware = require("../middleware/cache-middleware");

router.get(
  "/services",
  authenticateUser,authorizeRoles('admin' , 'super-admin' , 'customer'), cacheMiddleware("utility_services_list", 300),
  utilityController.getAllUtilityServices
);
router.get(
  "/persons",
  authenticateUser,authorizeRoles('admin' , 'super-admin' , 'customer'),cacheMiddleware("utility_person_list", 300),
  utilityController.getAllUtilityPersonList
);

router.post(
  "/person/details",
  authenticateUser,authorizeRoles('admin' , 'super-admin' , 'customer'),
  utilityController.getUtilityPersonDetails
);

module.exports = router;
