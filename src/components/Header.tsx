import { NavLink } from "react-router";
import { Moon, Sun, UtensilsCrossed } from "lucide-react";
import { useTheme } from "../context/ThemeComtext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <NavLink to="/" className="logo">
        <UtensilsCrossed size={24} aria-hidden="true" />
        Nordic Bites
      </NavLink>
      <nav aria-label="Aðalvalmynd">
        <ul className="nav-list">
          <li><NavLink to="/" end>Forsíða</NavLink></li>
          <li><NavLink to="/matsedill">Matseðill</NavLink></li>
          <li><NavLink to="/um-okkur">Um okkur</NavLink></li>
          <li><NavLink to="/hafa-samband">Hafa samband</NavLink></li>
        </ul>
      </nav>
      <button
        className="icon-button"
        onClick={toggleTheme}
        aria-label={theme === "light" ? "Skipta í dökkt þema" : "Skipta í ljóst þema"}
      >
        {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </header>
  );
}
