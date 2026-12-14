import { useParams, Link } from "react-router-dom";

function Details() {
  const { id } = useParams();

  const transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
  );

  const transaction = transactions.find(
    (item) => String(item.id) === id
  );

  if (!transaction) {
    return (
      <div>
        <h1>Transaction not found</h1>
        <Link to="/">Back to Transactions</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Transaction Details</h1>

      <div className="summary-card">
        <h2>{transaction.title}</h2>
        <p>Amount: {transaction.amount.toLocaleString()} ֏</p>
        <p>Category: {transaction.category}</p>
        <p>Date: {transaction.date}</p>
        <p>Type: {transaction.type}</p>

        <Link to="/">Back to Transactions</Link>
      </div>
    </div>
  );
}

export default Details;