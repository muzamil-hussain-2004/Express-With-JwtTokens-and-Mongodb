const express = require("express");
const { registerUser, LoginUser, currentUser } = require("../controllers/userController");
const validateToken = require("../middleWare/validateTokenHandler");
const router = express.Router();

router.post("/register",registerUser);
router.post("/login",LoginUser);
router.get("/current", validateToken, currentUser);

module.exports = router;
