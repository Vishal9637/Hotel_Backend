const express = require("express");
const router = express.Router();

const {
  getPayments,
  addPayment,
  updatePayment,
  deletePayment
} = require("../controllers/paymentController");

router.get("/", getPayments);
router.post("/", addPayment);
router.put("/:id", updatePayment);     // 🔥 NEW
router.delete("/:id", deletePayment);  // 🔥 NEW

module.exports = router;