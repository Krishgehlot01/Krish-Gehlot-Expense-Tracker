const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/krish_expense_tracker";

// Middleware
app.use(cors()); // Allows React frontend to call backend API
app.use(express.json()); // Parses incoming JSON request bodies

// Simple home route to verify server is running
app.get("/", (req, res) => {
  res.json({ message: "Krish Gehlot Expense Tracker API is running!" });
});

// Transaction API routes
app.use("/api/transactions", transactionRoutes);

// Connect to MongoDB and then start Express server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
    console.log("Database:", MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });
