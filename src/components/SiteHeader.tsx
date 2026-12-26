import {useEffect, useState, type MouseEvent} from "react";
import {flushSync} from "react-dom";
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

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
    const apply = () => {
      flushSync(() => setDark(next));
      document.documentElement.classList.toggle("dark", next);
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    // Wipe the new theme over the old one in a circle growing from the button.
    const {left, top, width, height} = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        {clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]},
        {duration: 600, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)"},
      );
    }).catch(() => {
      // The browser skipped the animation (e.g. a hidden tab); the theme is applied regardless.
    });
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
