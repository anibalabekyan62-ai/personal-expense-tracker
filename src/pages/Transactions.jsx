
import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

function Transactions() {
  const [transactions, setTransactions] = useState(() =>
    JSON.parse(localStorage.getItem("transactions") || "[]")
  );

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    type: "income",
  });

  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("");
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase());

      const matchesMonth =
        !month || item.date.startsWith(month);

      return matchesSearch && matchesMonth;
    });
  }, [transactions, search, month]);

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!form.title.trim()) newErrors.title = "Enter a name";
    if (!form.amount || Number(form.amount) <= 0)
      newErrors.amount = "Amount must be positive";
    if (!form.category.trim()) newErrors.category = "Enter category";
    if (!form.date) newErrors.date = "Select date";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    if (editId) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...form, amount: Number(form.amount), id: editId }
            : item
        )
      );
      setEditId(null);
    } else {
      setTransactions((prev) => [
        ...prev,
        { ...form, amount: Number(form.amount), id: Date.now() },
      ]);
    }

    setForm({
      title: "",
      amount: "",
      category: "",
      date: "",
      type: "income",
    });

    setErrors({});
  };

  const editTransaction = (item) => {
    setForm({
      title: item.title,
      amount: String(item.amount),
      category: item.category,
      date: item.date,
      type: item.type,
    });

    setEditId(item.id);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div>
      <h1>Personal Finance Dashboard</h1>

      <div className="summary">
        <div className="summary-card">
          <h3>Income</h3>
          <h2>{income.toLocaleString()} ֏</h2>
        </div>

        <div className="summary-card">
          <h3>Expenses</h3>
          <h2>{expense.toLocaleString()} ֏</h2>
        </div>

        <div className="summary-card">
          <h3>Balance</h3>
          <h2>{(income - expense).toLocaleString()} ֏</h2>
        </div>
      </div>

      <h2>{editId ? "Edit Transaction" : "Add Transaction"}</h2>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <label>
          Transaction name
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          {errors.title && <small>{errors.title}</small>}
        </label>

        <label>
          Amount
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          {errors.amount && <small>{errors.amount}</small>}
        </label>

        <label>
          Category
          <input
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          {errors.category && <small>{errors.category}</small>}
        </label>

        <label>
          Date
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          {errors.date && <small>{errors.date}</small>}
        </label>

        <label>
          Type
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <button type="submit">
          {editId ? "Save Changes" : "Add Transaction"}
        </button>

        {editId && (
          <button type="button" onClick={() => {
            setEditId(null);
            setErrors({});
            setForm({
              title: "",
              amount: "",
              category: "",
              date: "",
              type: "income",
            });
          }}>
            Cancel
          </button>
        )}
      </form>

      <h2>Transactions List</h2>

      <div className="filters">
        <input
          placeholder="Search transaction..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
      </div>

      {filteredTransactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        filteredTransactions.map((item) => (
          <div className="transaction-item" key={item.id}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.category} | {item.date}</p>
              <p>{item.type}</p>
            </div>

            <strong>{item.amount.toLocaleString()} ֏</strong>

            <Link to={`/details/${item.id}`}>Details</Link>

            <button onClick={() => editTransaction(item)}>
              Edit
            </button>

            <button onClick={() => deleteTransaction(item.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Transactions;
