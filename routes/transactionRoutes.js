const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const auth = require("../middleware/authMiddleware");

// ADD TRANSACTION
router.post("/add", auth, async (req, res) => {
  try {
    const { amount, type, category } = req.body;

    const transaction = new Transaction({
      userId: req.user.id,
      amount,
      type,
      category,
    });

    await transaction.save();

    res.json({ message: "Transaction added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL TRANSACTIONS
router.get("/", auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user.id,
    });

    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/monthly", auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id });

    const monthly = {};

    transactions.forEach(t => {
      const month = new Date(t.createdAt).toLocaleString("default", { month: "short" });

      if (!monthly[month]) {
        monthly[month] = 0;
      }

      if (t.type === "income") {
        monthly[month] += t.amount;
      } else {
        monthly[month] -= t.amount;
      }
    });

    res.json(monthly);

  } catch (err) {
    res.status(500).json({ message: "Error fetching monthly data" });
  }
});

module.exports = router;