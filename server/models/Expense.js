
import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0.01
    },

    category: {
        type: String,
        required: true,
        enum: ["Food", "Travel", "Shopping", "Others"]
    }

}, { timestamps: true });

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;
