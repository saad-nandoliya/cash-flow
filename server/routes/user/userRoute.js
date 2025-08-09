const express = require("express");
const router = express.Router();

const user = require("../../controller/user/user");

router.get("/getUserData", user.getUserData);
router.get("/getUserById/:id", user.getUserById);
router.route("/addUserData").post(user.addUserData);
router.delete("/deleteUserData/:id", user.deleteUserData);
router.route("/updateUserData/:id").put(user.updateUserData);

module.exports = router;