const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");

// GET all transactions (supports optional date and type filters)
router.get("/", async (req, res) => {
  try {
    const { fromDate, toDate, type } = req.query;
    const filter = {};

    // Filter by type (income / expense)
    if (type && type !== "all") {
      filter.type = type;
    }

    // Filter by date range (YYYY-MM-DD string comparison works nicely)
    if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = fromDate;
      if (toDate) filter.date.$lte = toDate;
    }

    const transactions = await Transaction.find(filter).sort({
      date: -1,
      createdAt: -1,
    });

    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch transactions", error: error.message });
  }
});

// POST - Add a new transaction
router.post("/", async (req, res) => {
  try {
    const { title, amount, type, category, date, note } = req.body;

    if (!title || !amount || !type || !date) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const newTransaction = new Transaction({
      title,
      amount: Number(amount),
      type,
      category: category || "Other",
      date,
      note: note || "",
    });

    const savedTransaction = await newTransaction.save();
    res.status(201).json(savedTransaction);
  } catch (error) {
    res.status(400).json({ message: "Failed to add transaction", error: error.message });
  }
});

// PUT - Update an existing transaction by ID
router.put("/:id", async (req, res) => {
  try {
    const { title, amount, type, category, date, note } = req.body;

    const updatedTransaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      {
        title,
        amount: Number(amount),
        type,
        category: category || "Other",
        date,
        note: note || "",
      },
      { new: true, runValidators: true }
    );

    if (!updatedTransaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.status(200).json(updatedTransaction);
  } catch (error) {
    res.status(400).json({ message: "Failed to update transaction", error: error.message });
  }
});

// DELETE - Delete a transaction by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedTransaction = await Transaction.findByIdAndDelete(req.params.id);

    if (!deletedTransaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.status(200).json({ message: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete transaction", error: error.message });
  }
});

module.exports = router;
