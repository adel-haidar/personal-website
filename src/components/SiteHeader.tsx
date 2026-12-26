import {useEffect, useState} from "react";
import {Link, NavLink} from "react-router-dom";
import {Moon, Sun} from "lucide-react";
import {Button} from "@/components/ui/neu/button";

const links = [
  {to: "/", label: "Home"},
  {to: "/tech-articles", label: "Tech", more: " Articles"},
  {to: "/language-learning", label: "Language", more: " Learning"},
];

const SiteHeader = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggleTheme = () => {
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
    setDark(!dark);
  };

  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 pt-5 sm:px-6">
      <Link to="/" aria-label="Home" className="neu neu-convex hidden size-11 items-center justify-center rounded-full font-serif text-xl sm:flex">
        A
      </Link>
      <nav aria-label="Main" className="neu-pressed flex gap-1 rounded-full p-1.5 [--neu-depth:0.35]">
        {links.map(({to, label, more}) => (
          <NavLink key={to} to={to} end={to === "/"}
                   className="nav-link rounded-full px-3 py-1.5 text-sm font-medium text-(--neu-text-muted) sm:px-4 aria-[current=page]:text-(--neu-text)">
            {label}<span className="hidden sm:inline">{more}</span>
          </NavLink>
        ))}
      </nav>
      <Button size="icon-lg" className="rounded-full [--neu-depth:0.5]" onClick={toggleTheme}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
        {dark ? <Sun/> : <Moon/>}
      </Button>
    </header>
  );
};

export default SiteHeader;
