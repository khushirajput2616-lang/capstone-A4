import { Link } from "react-router-dom";
import { FaHome, FaPlus, FaHistory } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav>
      <Link to="/"><FaHome /> Home</Link>
      <Link to="/add"><FaPlus /> Add</Link>
      <Link to="/history"><FaHistory /> History</Link>
    </nav>
  );
}