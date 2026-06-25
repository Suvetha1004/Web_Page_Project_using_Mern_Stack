import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">ClubVerse</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/clubs">Clubs</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>

    </nav>
  );
}

export default Navbar;