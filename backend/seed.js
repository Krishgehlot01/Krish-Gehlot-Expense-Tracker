const mongoose = require("mongoose");
require("dotenv").config();

const Transaction = require("./models/Transaction");

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/krish_expense_tracker";

// Sample data so the app and MongoDB Compass are not empty on first run
const sampleTransactions = [
  {
    title: "Internship Stipend",
    amount: 12000,
    type: "income",
    category: "Salary",
    date: "2026-12-01",
    note: "December month stipend",
  },
  {
    title: "Freelance Website Fix",
    amount: 3500,
    type: "income",
    category: "Freelance",
    date: "2026-12-10",
    note: "Small Bootstrap landing page task",
  },
  {
    title: "Metro & Auto Travel",
    amount: 1200,
    type: "expense",
    category: "Travel",
    date: "2026-12-05",
    note: "Office travel pass",
  },
  {
    title: "Lunch & Tea",
    amount: 850,
    type: "expense",
    category: "Food",
    date: "2026-12-15",
    note: "Canteen and snacks",
  },
  {
    title: "Mobile Recharge",
    amount: 299,
    type: "expense",
    category: "Bills",
    date: "2026-12-20",
    note: "Monthly data plan",
  },
  {
    title: "JavaScript Reference Book",
    amount: 650,
    type: "expense",
    category: "Study",
    date: "2026-12-22",
    note: "Bought for internship learning",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", MONGO_URI);

    const existingCount = await Transaction.countDocuments();
    if (existingCount > 0) {
      console.log(
        `Database already has ${existingCount} transactions. Skipping seed.`
      );
    } else {
      await Transaction.insertMany(sampleTransactions);
      console.log("Inserted 6 sample transactions into MongoDB!");
    }
  } catch (error) {
    console.error("Seed error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
