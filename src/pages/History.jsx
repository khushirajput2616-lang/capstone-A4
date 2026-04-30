import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import { FaHistory } from "react-icons/fa";

export default function History() {
  const { state, dispatch } = useContext(FinanceContext);

  return (
    <div className="container">
      <div className="card">
        <h2><FaHistory /> History</h2>

        {state.map(item => (
          <div key={item.id} style={itemStyle}>
            <span>{item.text} - ₹{item.amount}</span>

            <span style={{
              color: item.type === "income" ? "#22c55e" : "#ef4444"
            }}>
              {item.type}
            </span>

            <button onClick={() =>
              dispatch({ type: "DELETE", payload: item.id })
            }>
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const itemStyle = {
  display: "flex",
  justifyContent: "space-between",
  background: "#334155",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "8px"
};