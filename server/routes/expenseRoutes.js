
import express from "express";
import Expense from "../models/Expense.js";

const router = express.Router();

// POST: Add a new expense
router.post("/", async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        // Validation
        if (!title || !category || amount === undefined ||
            amount === null || amount === "") {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
            return res.status(400).json({
                success: false,
                message: "Amount must be greater than zero"
            });
        }

        const newExpense = new Expense({
            title,
            amount,
            category
        });

        await newExpense.save();

        res.status(201).json({
            success: true,
            message: "Expense added successfully",
            expense: newExpense
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});



// GET: Retrieve all expenses
router.get("/", async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            expenses
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});



// DELETE: Delete an expense
router.delete("/:id", async (req, res) => {
    try {
        const deletedExpense = await Expense.findByIdAndDelete(
            req.params.id
        );

        if (!deletedExpense) {
            return res.status(404).json({
                success: false,
                message: "Expense not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


export default router;
