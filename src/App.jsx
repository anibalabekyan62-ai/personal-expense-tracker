
import { NavLink, Routes, Route } from "react-router-dom";
import Transactions from "./pages/Transactions";
import Details from "./pages/Details";
import Budget from "./pages/Budget";
import "./App.css";

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>MyFinance</h2>
        <nav>
          <NavLink to="/">Transactions</NavLink>
          <NavLink to="/budget">Monthly Budget</NavLink>
        </nav>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Transactions />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/budget" element={<Budget />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
