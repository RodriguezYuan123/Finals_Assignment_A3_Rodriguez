import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar glass-panel">
      <Link to="/" className="nav-brand">JR Portfolio</Link>
      <div className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          About Me
        </NavLink>
        <NavLink 
          to="/contact" 
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
