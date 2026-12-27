const mongoose = require("mongoose");

// Schema defines the structure of each document in MongoDB
const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    type: {
      type: String,
      required: true,
      enum: ["income", "expense"],
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: "Other",
    },
    date: {
      type: String, // Stored as YYYY-MM-DD so date filtering is simple
      required: true,
    },
    note: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// MongoDB will create a collection named "transactions"
const Transaction = mongoose.model("Transaction", transactionSchema);

module.exports = Transaction;
