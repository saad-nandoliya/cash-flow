const express = require("express");
const router = express.Router();

const borrowPayment = require("../../../controller/memberDashboard/borrowPayment/borrowPayment");

router.get("/getTransactionData/:id", borrowPayment.getTransactionData);
router.get("/getBorrowPaymentData", borrowPayment.getBorrowPaymentData);
router.get("/getBorrowPaymentById/:id", borrowPayment.getBorrowPaymentById);
router.get("/getBorrowPaymentByMemberId/:id", borrowPayment.getBorrowPaymentByMemberId);
router.route("/addBorrowPaymentData").post(borrowPayment.addBorrowPaymentData);
router.delete("/deleteBorrowPaymentData/:id", borrowPayment.deleteBorrowPaymentData);
router.put("/updateBorrowPaymentData/:id", borrowPayment.updateBorrowPaymentData)

module.exports = router;
