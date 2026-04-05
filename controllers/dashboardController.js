const db = require("../config/db");

exports.getDashboardStats = (req, res) => {
  const stats = {};

  // Total Revenue
  db.query("SELECT SUM(amount) AS totalRevenue FROM payments", (err, rev) => {
    if (err) return res.status(500).json(err);

    stats.revenue = rev[0].totalRevenue || 0;

    // Total Bookings
    db.query("SELECT COUNT(*) AS totalBookings FROM bookings", (err2, book) => {
      if (err2) return res.status(500).json(err2);

      stats.bookings = book[0].totalBookings;

      // Total Customers
      db.query("SELECT COUNT(*) AS totalCustomers FROM customers", (err3, cust) => {
        if (err3) return res.status(500).json(err3);

        stats.customers = cust[0].totalCustomers;

        // Total Rooms
        db.query("SELECT COUNT(*) AS totalRooms FROM rooms", (err4, room) => {
          if (err4) return res.status(500).json(err4);

          stats.rooms = room[0].totalRooms;

          // Monthly Revenue (chart)
          db.query(`
            SELECT 
              DATE_FORMAT(payment_date, '%b') AS month,
              SUM(amount) AS total
            FROM payments
            GROUP BY month
          `, (err5, monthly) => {
            if (err5) return res.status(500).json(err5);

            stats.monthly = monthly;

            res.json(stats);
          });
        });
      });
    });
  });
};