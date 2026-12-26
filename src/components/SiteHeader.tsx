import {useEffect, useState, type MouseEvent} from "react";
import {flushSync} from "react-dom";
import {Link, NavLink} from "react-router-dom";
import {Moon, Sun} from "lucide-react";
import {locales, useI18n, type Locale} from "@/i18n";
import {Button} from "@/components/ui/neu/button";

const SiteHeader = () => {
  const {t, locale, setLocale} = useI18n();
  const links = [
    {to: "/", label: t.nav.home},
    {to: "/tech-articles", label: t.nav.tech, more: t.nav.techMore},
    {to: "/language-learning", label: t.nav.language, more: t.nav.languageMore},
  ];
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
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 pt-5 sm:px-6">
      <Link to="/" aria-label={t.nav.home} className="neu neu-convex hidden size-11 items-center justify-center rounded-full font-serif text-xl sm:flex">
        {t.monogram}
      </Link>
      <nav aria-label="Main" className="neu-pressed flex gap-1 rounded-full p-1.5 [--neu-depth:0.35]">
        {links.map(({to, label, more}) => (
          <NavLink key={to} to={to} end={to === "/"}
                   className="nav-link rounded-full px-3 py-1.5 text-sm font-medium text-(--neu-text-muted) sm:px-4 aria-[current=page]:text-(--neu-text)">
            {label}<span className="hidden sm:inline">{more}</span>
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-2 sm:gap-3">
      <select aria-label={t.chooseLanguage} value={locale} onChange={(event) => setLocale(event.target.value as Locale)}
              className="neu neu-convex h-11 cursor-pointer appearance-none rounded-full px-3 text-center text-sm font-semibold [--neu-depth:0.5]">
        {locales.map((code) => <option key={code} value={code}>{code.toUpperCase()}</option>)}
      </select>
      <Button size="icon-lg" className="rounded-full [--neu-depth:0.5]" onClick={toggleTheme}
              aria-label={dark ? t.switchToLight : t.switchToDark}>
        {dark ? <Sun/> : <Moon/>}
      </Button>
      </div>
    </header>
  );
};

export default SiteHeader;
