import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigateTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigateTo("/")} style={{ cursor: "pointer" }}>
        <span className="logo-icon">⌂</span>
        <span>DreamNest</span>
      </div>

      <button
        type="button"
        className={`nav-menu-toggle${menuOpen ? " is-open" : ""}`}
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div id="primary-navigation" className={`nav-links${menuOpen ? " is-open" : ""}`}>
        <a onClick={() => navigateTo("/")} style={{ cursor: "pointer" }}>Home</a>
        <a onClick={() => navigateTo("/projects")} style={{ cursor: "pointer" }}>Projects</a>
        <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
        <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
        <a onClick={() => navigateTo("/about")} style={{ cursor: "pointer" }}>About</a>
        <a onClick={() => navigateTo("/contact")} style={{ cursor: "pointer" }}>Contact</a>
        <button className="login-nav-button" onClick={() => navigateTo("/login")}>Login</button>
        <button
  className="nav-button"
  onClick={() => navigateTo("/furniture")}
>
  Furniture Explorer
</button>
        <button className="nav-button" onClick={() => navigateTo("/studio")}>Open Studio</button>
      </div>
    </nav>
  );
}

export default Navbar;
