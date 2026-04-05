const db = require("../config/db");

// ✅ GET ROOMS
exports.getRooms = (req, res) => {
  db.query("SELECT * FROM rooms ORDER BY room_id DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};


// ✅ ADD ROOM
exports.addRoom = (req, res) => {
  let { room_number, room_type, price, status } = req.body;

  if (!room_number || !room_type || !price) {
    return res.status(400).json({ message: "All fields required" });
  }

  price = Number(price);
  if (isNaN(price)) {
    return res.status(400).json({ message: "Invalid price" });
  }

  status = status || "available";

  db.query(
    "INSERT INTO rooms (room_number, room_type, price, status) VALUES (?, ?, ?, ?)",
    [room_number, room_type, price, status],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Room Added ✅",
        room_id: result.insertId
      });
    }
  );
};


// ✅ UPDATE ROOM 🔥
exports.updateRoom = (req, res) => {
  const { id } = req.params;
  let { room_number, room_type, price, status } = req.body;

  if (!room_number || !room_type || !price) {
    return res.status(400).json({ message: "All fields required" });
  }

  price = Number(price);

  db.query(
    "UPDATE rooms SET room_number=?, room_type=?, price=?, status=? WHERE room_id=?",
    [room_number, room_type, price, status, id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Room Updated ✅" });
    }
  );
};


// ✅ DELETE ROOM 🔥
exports.deleteRoom = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM rooms WHERE room_id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Room Deleted 🗑️" });
    }
  );
};