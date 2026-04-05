const express = require("express");
const cors = require("cors");

const app = express();

// ================= IMPORT ROUTES =================
const roomRoutes = require("./routes/roomRoutes");
const customerRoutes = require("./routes/customerRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

// 🔥 ADD THIS (IMPORTANT)
const dashboardRoutes = require("./routes/dashboardRoutes");


// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());


// ================= API ROUTES =================
app.use("/api/rooms", roomRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/payments", paymentRoutes);

// 🔥 ADD THIS (FIX YOUR ERROR)
app.use("/api/dashboard", dashboardRoutes);


// ================= TEST ROUTE =================
app.get("/", (req, res) => {
  res.send("Hotel Management Backend Running ✅");
});


// ================= DEBUG LOGS =================
console.log("roomRoutes:", typeof roomRoutes);
console.log("customerRoutes:", typeof customerRoutes);
console.log("bookingRoutes:", typeof bookingRoutes);
console.log("paymentRoutes:", typeof paymentRoutes);
console.log("dashboardRoutes:", typeof dashboardRoutes); // 🔥 NEW


// ================= 404 HANDLER =================
app.use((req, res) => {
  res.status(404).json({ message: "Route Not Found ❌" });
});


// ================= GLOBAL ERROR =================
app.use((err, req, res, next) => {
  console.error("Server Error:", err.stack);
  res.status(500).json({ error: "Something went wrong 🚨" });
});


// ================= START SERVER =================
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} 🚀`);
});