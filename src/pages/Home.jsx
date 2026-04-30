import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import { FaWallet, FaArrowUp, FaArrowDown } from "react-icons/fa";

export default function Home() {
  const { state } = useContext(FinanceContext);

  const income = state.filter(t => t.type === "income")
    .reduce((a, t) => a + t.amount, 0);

  const expense = state.filter(t => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="container">
      <div className="card">
        <h2><FaWallet /> Balance: ₹{balance}</h2>

        <h3 style={{ color: "#22c55e" }}>
          <FaArrowUp /> Income: ₹{income}
        </h3>

        <h3 style={{ color: "#ef4444" }}>
          <FaArrowDown /> Expense: ₹{expense}
        </h3>
      </div>
    </div>
  );
}