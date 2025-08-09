const express = require("express");
const router = express.Router();

const repayBorrow = require("../../../controller/memberDashboard/repayBorrow/repayBorrow");

router.get("/getRepayBorrowPaymentData", repayBorrow.getRepayBorrowPaymentData);
router.get("/getRepayBorrowPaymentById/:id", repayBorrow.getRepayBorrowPaymentById);
router.get("/getRepayBorrowPaymentByMemberId/:id", repayBorrow.getRepayBorrowPaymentByMemberId);
router.route("/addRepayBorrowPayment").post(repayBorrow.addRepayBorrowPayment);
router.delete("/deleteRepayBorrowPayment/:id", repayBorrow.deleteRepayBorrowPayment);
router.put("/updateRepayBorrowPayment/:id", repayBorrow.updateRepayBorrowPayment)

module.exports = router;
