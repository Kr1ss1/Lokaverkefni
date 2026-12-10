import { NavLink } from "react-router";

export default function Header() {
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
    </header>
  );
}
