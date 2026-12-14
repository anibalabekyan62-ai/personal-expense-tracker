import { useState, useEffect } from "react";

function Budget() {
  const [budget, setBudget] = useState(
    Number(localStorage.getItem("monthlyBudget")) || 0
  );

  const [transactions] = useState(() =>
    JSON.parse(localStorage.getItem("transactions") || "[]")
  );

  const month = new Date().toISOString().slice(0, 7);

  const expenses = transactions
    .filter(item => item.type === "expense" && item.date.startsWith(month))
    .reduce((sum, item) => sum + item.amount, 0);

  useEffect(() => {
    localStorage.setItem("monthlyBudget", budget);
  }, [budget]);

  return (
    <div>
      <h1>Monthly Budget</h1>

      <div className="summary-card">
        <h3>Set Monthly Budget</h3>

        <input
          type="number"
          min="0"
          value={budget}
          onChange={e => setBudget(Math.max(0, Number(e.target.value)))}
        />

        <h3>Monthly Expenses: {expenses.toLocaleString()} ֏</h3>

        <h2>
          Remaining: {(budget - expenses).toLocaleString()} ֏
        </h2>

        <p>
          {budget > 0
            ? `${Math.min(100, Math.round(expenses / budget * 100))}% used`
            : "Set your budget"}
        </p>
      </div>
    </div>
  );
}

export default Budget;