import { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

export default function Add() {
  const { dispatch } = useContext(FinanceContext);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        text,
        amount: Number(amount),
        type,
      },
    });

    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="container">
      <input placeholder="Text" value={text} onChange={(e) => setText(e.target.value)} />
      <br /><br />
      <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <br /><br />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <br /><br />
      <button style={btn}>Add</button>
    </form>
  );
}

const btn = {
  padding: "8px 16px",
  background: "#22c55e",
  color: "white",
  border: "none",
  borderRadius: "6px"
};