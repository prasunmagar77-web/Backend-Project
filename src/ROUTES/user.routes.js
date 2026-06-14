const  express = require("express");
const authControllers = require("../CONTROLLER/user.controller");
const router = express.Router();

router.post("/register",authControllers.userRegister);

module.exports = router;