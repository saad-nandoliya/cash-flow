const express = require("express");
const router = express.Router();

const reFund = require("../../../controller/memberDashboard/Refund/refund");

router.get("/getReFundPaymentData", reFund.getReFundPaymentData);
router.get("/getReFundPaymentById/:id", reFund.getReFundPaymentById);
router.get("/getReFundPaymentByMemberId/:id", reFund.getReFundPaymentByMemberId);
router.route("/addReFundPayment").post(reFund.addReFundPayment);
router.delete("/deleteReFundPayment/:id", reFund.deleteReFundPayment);
router.put("/updateReFundPayment/:id", reFund.updateReFundPayment)

module.exports = router;
