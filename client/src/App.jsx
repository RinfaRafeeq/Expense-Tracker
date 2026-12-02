
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5001/expenses";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  // Get all expenses from MongoDB
  const fetchExpenses = async () => {
    try {
      const response = await axios.get(API);
      setExpenses(response.data.expenses);
    } catch (error) {
      console.log("Error fetching expenses:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Calculate total expenses
  const totalExpense = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // Add a new expense
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || !category || Number(amount) <= 0) {
      alert("Please enter valid expense details");
      return;
    }

    try {
      await axios.post(API, {
        title,
        amount: Number(amount),
        category
      });

      setTitle("");
      setAmount("");
      setCategory("");

      fetchExpenses();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add expense");
    }
  };

  // Delete an expense
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchExpenses();
    } catch (error) {
      alert("Failed to delete expense");
    }
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      {/* Total Expense */}
      <div className="total-card">
        <h3>Total Expenses</h3>
        <h2>₹{totalExpense.toFixed(2)}</h2>
      </div>

      {/* Add Expense Form */}
      <div className="form-card">
        <h2>Add Expense</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Expense Title</label>
            <input
              type="text"
              placeholder="Enter expense title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <button type="submit">+ Add Expense</button>
        </form>
      </div>

      {/* Expense History */}
      <div className="table-card">
        <h2>Expense History</h2>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.length === 0 ? (
              <tr>
                <td colSpan="4">No expenses found</td>
              </tr>
            ) : (
              expenses.map((expense) => (
                <tr key={expense._id}>
                  <td>{expense.title}</td>
                  <td>{expense.category}</td>
                  <td>₹{expense.amount.toFixed(2)}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(expense._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
