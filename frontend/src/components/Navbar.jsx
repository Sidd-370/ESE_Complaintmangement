import {
  Link,
} from "react-router-dom";

import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>
        Smart Complaint System
      </h2>

      <div className="nav-links">
        <Link to="/">
          Home
        </Link>

        <Link to="/signup">
          Signup
        </Link>

        <Link to="/login">
          Login
        </Link>

        <Link to="/add-complaint">
          Add Complaint
        </Link>

        <Link to="/complaints">
          Complaints
        </Link>

        <Link to="/status">
          Status
        </Link>

        <Link to="/ai-analysis">
          AI Analysis
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;