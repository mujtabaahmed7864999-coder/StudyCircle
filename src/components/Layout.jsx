import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useGroup } from "../context/GroupContext";

export default function Layout({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem("studycircle-dark") === "true");
  const { memberIds } = useGroup();
  const toggleTheme = () => {
    const next = !dark; setDark(next);
    localStorage.setItem("studycircle-dark", String(next));
    document.documentElement.classList.toggle("dark", next);
  };
  if (dark && !document.documentElement.classList.contains("dark")) document.documentElement.classList.add("dark");
  if (!dark && document.documentElement.classList.contains("dark")) document.documentElement.classList.remove("dark");

  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-icon">✦</span> StudyCircle</Link>
      <nav>
        <NavLink to="/" end>▦ Directory</NavLink>
        <NavLink to="/group">♧ My group <span className="count">{memberIds.length}</span></NavLink>
      </nav>
      <button className="theme-button" onClick={toggleTheme} aria-label="Toggle dark mode">{dark ? "☀" : "☾"}</button>
    </header>
    <main>{children}</main>
    <footer>Demo directory with sample profiles from JSONPlaceholder. Study preferences are fictional.</footer>
  </div>;
}
