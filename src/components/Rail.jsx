import { useState } from "react";

const items = [
  ["home", "⌂", "Home"],
  ["work", "▣", "Work"],
  ["skills", "⚡", "Skills"],
  ["experience", "✦", "Experience"],
  ["contact", "✉", "Contact"],
];

export default function Rail() {
  const [active, setActive] = useState("home");
  return (
    <nav className="rail" aria-label="Sections">
      {items.map(([id, icon, label]) => (
        <a
          key={id}
          href={`#${id}`}
          className={active === id ? "on" : ""}
          onClick={() => setActive(id)}
          aria-label={label}
          title={label}
        >
          {icon}
        </a>
      ))}
    </nav>
  );
}
