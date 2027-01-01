import { useState } from "react";
import { NavLink } from "react-router-dom";
import { NAV, SITE } from "../data/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
          {SITE.name}
        </NavLink>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav id="site-nav" className={`nav ${open ? "open" : ""}`} aria-label="Primary">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              onClick={() => setOpen(false)}
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
          <a className="hub-link" href={SITE.traktrain} target="_blank" rel="noreferrer">
            Traktrain
          </a>
          <a className="hub-link" href={SITE.youtube} target="_blank" rel="noreferrer">
            YouTube
          </a>
        </nav>
      </div>
    </header>
  );
}
