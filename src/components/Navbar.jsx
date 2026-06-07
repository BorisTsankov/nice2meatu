import { useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="navbar">
      <a className="brand" href="#home" onClick={closeMenu}>
        <img src={logo} alt="Nice2MeatU logo" />
        <span>Nice<span>2</span>MeatU</span>
      </a>

      <button className="mobile-menu-btn" onClick={() => setOpen(!open)}>
        {open ? "Затвори" : "Меню"}
      </button>

      <div className={`nav-links ${open ? "open" : ""}`}>
        <a href="#menu" onClick={closeMenu}>Меню</a>
        <a href="#catering" onClick={closeMenu}>Кетъринг</a>
        <a href="#gallery" onClick={closeMenu}>Галерия</a>
        <a href="#contact" onClick={closeMenu}>Контакти</a>
      </div>
    </nav>
  );
}