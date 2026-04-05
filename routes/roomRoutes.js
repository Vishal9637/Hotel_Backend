const express = require("express");
const router = express.Router();

const {
  getRooms,
  addRoom,
  updateRoom,
  deleteRoom
} = require("../controllers/roomController");

router.get("/", getRooms);
router.post("/", addRoom);
router.put("/:id", updateRoom);     // 🔥 NEW
router.delete("/:id", deleteRoom);  // 🔥 NEW

module.exports = router;