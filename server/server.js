
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import expenseRoutes from "./routes/expenseRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

// Test route
app.get("/", (req, res) => {
    res.send("Expense Tracker API is running");
});

// Expense routes
app.use("/expenses", expenseRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
