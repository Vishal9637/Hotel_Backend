const db = require("../config/db");

// ✅ GET PAYMENTS
exports.getPayments = (req, res) => {
  const sql = `
    SELECT 
      p.payment_id,
      p.amount,
      p.payment_method,
      DATE(p.payment_date) AS payment_date,
      b.booking_id,
      c.name AS customer_name,
      r.room_number
    FROM payments p
    JOIN bookings b ON p.booking_id = b.booking_id
    JOIN customers c ON b.customer_id = c.customer_id
    JOIN rooms r ON b.room_id = r.room_id
    ORDER BY p.payment_id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};


// ✅ ADD PAYMENT
exports.addPayment = (req, res) => {
  let { booking_id, amount, payment_method } = req.body;

  if (!booking_id || !amount || !payment_method) {
    return res.status(400).json({ message: "All fields required" });
  }

  amount = Number(amount);

  db.query(
    "INSERT INTO payments (booking_id, amount, payment_method) VALUES (?, ?, ?)",
    [booking_id, amount, payment_method],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Payment Added ✅",
        payment_id: result.insertId
      });
    }
  );
};


// ✅ UPDATE PAYMENT 🔥
exports.updatePayment = (req, res) => {
  const { id } = req.params;
  let { booking_id, amount, payment_method } = req.body;

  if (!booking_id || !amount || !payment_method) {
    return res.status(400).json({ message: "All fields required" });
  }

  amount = Number(amount);

  db.query(
    "UPDATE payments SET booking_id=?, amount=?, payment_method=? WHERE payment_id=?",
    [booking_id, amount, payment_method, id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Payment Updated ✅" });
    }
  );
};


// ✅ DELETE PAYMENT 🔥
exports.deletePayment = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM payments WHERE payment_id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Payment Deleted 🗑️" });
    }
  );
};