const express = require("express");
const router = express.Router();

const {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer
} = require("../controllers/customerController");

// ✅ Routes
router.get("/", getCustomers);
router.post("/", addCustomer);
router.put("/:id", updateCustomer);     // 🔥 NEW
router.delete("/:id", deleteCustomer);  // 🔥 NEW

module.exports = router;