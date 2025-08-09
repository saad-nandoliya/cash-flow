const express = require("express");
const router = express.Router();

const member = require("../../controller/member/member");

router.get("/getMemberData", member.getMemberData);
router.get("/getMemberById/:id", member.getMemberById);
router.route("/addMemberData").post(member.addMemberData);
router.delete("/deleteMemberData/:id", member.deleteMemberData);
router.route("/updateMemberData/:id").put(member.updateMemberData);

module.exports = router;