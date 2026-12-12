import { NavLink } from "react-router";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeComtext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <NavLink to="/" className="logo">Nordic Bites</NavLink>
      <nav>
        <ul className="nav-list">
          <li><NavLink to="/" end>Forsíða</NavLink></li>
          <li><NavLink to="/matsedill">Matseðill</NavLink></li>
          <li><NavLink to="/um-okkur">Um okkur</NavLink></li>
          <li><NavLink to="/hafa-samband">Hafa samband</NavLink></li>
        </ul>
      </nav>
      <button onClick={toggleTheme} aria-label="Skipta um þema">
        {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </header>
  );
}
