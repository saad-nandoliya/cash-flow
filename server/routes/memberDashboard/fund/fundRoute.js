const express = require("express");
const router = express.Router();

const fund = require("../../../controller/memberDashboard/fund/fund");

router.get("/getFundPaymentData", fund.getFundPaymentData);
router.get("/getFundPaymentById/:id", fund.getFundPaymentById);
router.get("/getFundPaymentByMemberId/:id", fund.getFundPaymentByMemberId);
router.route("/addFundPayment").post(fund.addFundPayment);
router.delete("/deleteFundPayment/:id", fund.deleteFundPayment);
router.put("/updateFundPayment/:id", fund.updateFundPayment)

module.exports = router;
