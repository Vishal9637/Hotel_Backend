const db = require("../config/db");


// ✅ GET BOOKINGS (🔥 FIXED DATE ISSUE)
exports.getBookings = (req, res) => {
  const sql = `
    SELECT 
      b.booking_id,
      b.customer_id,
      b.room_id,
      DATE(b.check_in) AS check_in,
      DATE(b.check_out) AS check_out,
      b.status,
      c.name AS customer_name,
      r.room_number
    FROM bookings b
    JOIN customers c ON b.customer_id = c.customer_id
    JOIN rooms r ON b.room_id = r.room_id
    ORDER BY b.booking_id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("GET BOOKINGS ERROR:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};



// ✅ ADD BOOKING
exports.addBooking = (req, res) => {
  let { customer_id, room_id, check_in, check_out } = req.body;

  if (!customer_id || !room_id || !check_in || !check_out) {
    return res.status(400).json({ message: "All fields required" });
  }

  // 🔥 FIX: Remove timezone issue
  check_in = check_in.split("T")[0];
  check_out = check_out.split("T")[0];

  if (check_out <= check_in) {
    return res.status(400).json({ message: "Invalid dates" });
  }

  // Check room availability
  db.query(
    "SELECT status FROM rooms WHERE room_id = ?",
    [room_id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (!result.length || result[0].status !== "available") {
        return res.status(400).json({ message: "Room not available" });
      }

      // Insert booking
      db.query(
        "INSERT INTO bookings (customer_id, room_id, check_in, check_out, status) VALUES (?, ?, ?, ?, ?)",
        [customer_id, room_id, check_in, check_out, "confirmed"],
        (err2, insertResult) => {
          if (err2) return res.status(500).json(err2);

          // Update room status
          db.query(
            "UPDATE rooms SET status='occupied' WHERE room_id=?",
            [room_id]
          );

          res.json({
            message: "Booking Created ✅",
            booking_id: insertResult.insertId
          });
        }
      );
    }
  );
};



// ✅ UPDATE BOOKING (🔥 FULL FIX)
exports.updateBooking = (req, res) => {
  const { id } = req.params;
  let { customer_id, room_id, check_in, check_out } = req.body;

  if (!customer_id || !room_id || !check_in || !check_out) {
    return res.status(400).json({ message: "All fields required" });
  }

  // 🔥 Fix date format
  check_in = check_in.split("T")[0];
  check_out = check_out.split("T")[0];

  if (check_out <= check_in) {
    return res.status(400).json({ message: "Invalid dates" });
  }

  // Get old room
  db.query(
    "SELECT room_id FROM bookings WHERE booking_id=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (!result.length) {
        return res.status(404).json({ message: "Booking not found" });
      }

      const oldRoomId = result[0].room_id;

      // Update booking
      db.query(
        `UPDATE bookings 
         SET customer_id=?, room_id=?, check_in=?, check_out=? 
         WHERE booking_id=?`,
        [customer_id, room_id, check_in, check_out, id],
        (err2, updateResult) => {
          if (err2) return res.status(500).json(err2);

          // Handle room change
          if (oldRoomId !== room_id) {
            db.query(
              "UPDATE rooms SET status='available' WHERE room_id=?",
              [oldRoomId]
            );

            db.query(
              "UPDATE rooms SET status='occupied' WHERE room_id=?",
              [room_id]
            );
          }

          res.json({ message: "Booking Updated ✅" });
        }
      );
    }
  );
};



// ✅ DELETE BOOKING
exports.deleteBooking = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT room_id FROM bookings WHERE booking_id=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (!result.length) {
        return res.status(404).json({ message: "Booking not found" });
      }

      const room_id = result[0].room_id;

      db.query(
        "DELETE FROM bookings WHERE booking_id=?",
        [id],
        (err2) => {
          if (err2) return res.status(500).json(err2);

          db.query(
            "UPDATE rooms SET status='available' WHERE room_id=?",
            [room_id]
          );

          res.json({ message: "Booking Deleted 🗑️" });
        }
      );
    }
  );
};