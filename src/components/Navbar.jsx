import React, { useState } from "react";

const navItems = [
  { id: 1, label: "Home", href: "#" },
  { id: 2, label: "Chi siamo", href: "#" },
  { id: 3, label: "Contatti", href: "#" },
];

const Navbar = () => {
  const [activeId, setActiveId] = useState(navItems[0].id);

  return (
    <nav>
      <ul>
        {navItems.map(item => (
          <li
            key={item.id}
            className={item.id === activeId ? "active" : ""}
            onClick={() => setActiveId(item.id)}
            style={{ cursor: "pointer", display: "inline", marginRight: "10px" }}
          >
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
      <style>{`
        .active {
          font-weight: bold;
          color: blue;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
