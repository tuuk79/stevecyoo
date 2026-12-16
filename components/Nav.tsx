"use client";

import { useState } from "react";

const links = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <nav className="nav wrap" aria-label="Main">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>Steve Yoo</a>
        <button
          className="toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <ul id="menu" className={open ? "menu open" : "menu"}>
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
