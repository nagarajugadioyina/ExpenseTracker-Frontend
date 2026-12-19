import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [expenses, setExpenses] = useState([]);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchCategory, setSearchCategory] = useState("");

  const API_URL="https://expensetracker-backend-qq2h.onrender.com/api/expenses"

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = () => {
    axios.get(API_URL)
      .then(response => {
        setExpenses(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  };




  const addExpense = () => {

    const newExpense = {
      description: description,
      amount: amount,
      category: category,
      expenseDate: expenseDate
    };

    axios.post(API_URL, newExpense)
      .then(response => {
        console.log(response.data);

        setDescription("");
        setAmount("");
        setCategory("");
        setExpenseDate("");

        loadExpenses();
      })
      .catch(error => {
        console.log(error);
      });
  };

  const editExpense = (expense) => {

    setEditingId(expense.id);
    setDescription(expense.description);
    setAmount(expense.amount);
    setCategory(expense.category);
    setExpenseDate(expense.expenseDate);
  };

  const updateExpense = () => {

    const updatedExpense = {
      description: description,
      amount: amount,
      category: category,
      expenseDate: expenseDate
    };

    axios.put(
      `${API_URL}/${editingId}`,
      updatedExpense
    )
      .then(() => {

        setEditingId(null);
        setDescription("");
        setAmount("");
        setCategory("");
        setExpenseDate("");

        loadExpenses();
      })
      .catch(error => {
        console.log(error);
      });
  };


  const deleteExpense = (id) => {

    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        loadExpenses();
      })
      .catch(error => {
        console.log(error);
      });
  };


  return (
    <div className="container">

      <h1>💰 Expense Tracker</h1>
      <h4> Created by Nagaraju., MCA.,B.Sc(MSCS)</h4>

      <div className="form-card">

        <h2>Add Expense</h2>

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="date"
          value={expenseDate}
          onChange={(e) => setExpenseDate(e.target.value)}
        />

        {editingId === null ? (
          <button onClick={addExpense}>
            Add Expense
          </button>
        ) : (
          <button onClick={updateExpense}>
            Update Expense
          </button>
        )}

      </div>

      <input
        type="text"
        placeholder="Search by category"
        value={searchCategory}
        onChange={(e) => setSearchCategory(e.target.value)}
      />

      <h2>Existing Expenses</h2>

      {expenses
        .filter(expense =>
          (expense.category || "")
            .toLowerCase()
            .includes(searchCategory.toLowerCase())
        )
        .map(expense => (

          <div className="expense-card" key={expense.id}>

            <h3>{expense.description}</h3>

            <p>Amount: ₹{expense.amount}</p>

            <p>Category: {expense.category}</p>

            <p>Date: {expense.expenseDate}</p>
            <button onClick={() => editExpense(expense)}>
              Edit
            </button>
            <button onClick={() => deleteExpense(expense.id)}>
              Delete
            </button>

          </div>

        ))}

    </div>
  );
}

export default App;