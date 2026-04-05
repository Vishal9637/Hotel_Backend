const db = require("../config/db");

// ✅ GET customers
exports.getCustomers = (req, res) => {
  db.query("SELECT * FROM customers ORDER BY customer_id DESC", (err, result) => {
    if (err) {
      console.error("GET Customers Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};


// ✅ ADD customer
exports.addCustomer = (req, res) => {
  const { name, phone, email } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required." });
  }

  db.query(
    "INSERT INTO customers (name, phone, email) VALUES (?, ?, ?)",
    [name, phone || null, email || null],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({
        message: "Customer Added ✅",
        customer_id: result.insertId
      });
    }
  );
};


// ✅ UPDATE customer 🔥
exports.updateCustomer = (req, res) => {
  const { id } = req.params;
  const { name, phone, email } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required." });
  }

  db.query(
    "UPDATE customers SET name=?, phone=?, email=? WHERE customer_id=?",
    [name, phone || null, email || null, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Customer Updated ✅" });
    }
  );
};


// ✅ DELETE customer 🔥
exports.deleteCustomer = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM customers WHERE customer_id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Customer Deleted 🗑️" });
    }
  );
};