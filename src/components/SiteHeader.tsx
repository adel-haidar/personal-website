import {useEffect, useRef, useState, type MouseEvent} from "react";
import {flushSync} from "react-dom";
import {Link, NavLink, useLocation} from "react-router-dom";
import {Moon, Sun} from "lucide-react";
import {useI18n} from "@/i18n";
import {DockedPhoto, SectionNav, useScroll} from "@/components/ScrollAids";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {Button} from "@/components/ui/neu/button";

const SiteHeader = () => {
  const {t} = useI18n();
  const links = [
    {to: "/", label: t.nav.home},
    {to: "/tech-articles", label: t.nav.tech, more: t.nav.techMore},
    {to: "/language-learning", label: t.nav.language, more: t.nav.languageMore},
    {to: "/presentations", label: t.nav.talks},
    {to: "/side-projects", label: t.nav.ideas},
  ];
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const {pathname} = useLocation();
  const line = useRef<HTMLDivElement>(null);
  const {scrolled, docked, section} = useScroll(line);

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
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <div ref={line} className="progress" aria-hidden="true"/>
      <div className="header-row relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-2 px-3 sm:flex-nowrap sm:justify-between sm:gap-3 sm:px-6">
      {/* Phones: logo, language and theme share the top row; the docked photo moves down beside the menu. */}
      <div className={`sm:order-none sm:size-11 ${docked ? "order-last" : ""}`}>
        {docked ? <DockedPhoto/> : (
          <Link to="/" aria-label={t.nav.home} className="neu neu-convex flex size-11 items-center justify-center rounded-full font-serif text-xl">
            {t.monogram}
          </Link>
        )}
      </div>
      <nav aria-label="Main" className={`relative z-[1] neu-pressed order-last flex justify-between gap-1 sm:order-none ${docked ? "flex-1 sm:flex-none" : "w-full sm:w-auto"} rounded-full p-1.5 [--neu-depth:0.35]`}>
        {links.map(({to, label, more}) => (
          <NavLink key={to} to={to} end={to === "/"}
                   className="nav-link rounded-full px-2 py-1.5 text-xs sm:text-sm font-medium text-(--neu-text-muted) sm:px-4 aria-[current=page]:text-(--neu-text)">
            {label}<span className="hidden md:inline">{more}</span>
          </NavLink>
        ))}
      </nav>
      <div className={`flex items-center justify-end gap-2 sm:w-auto sm:flex-none sm:gap-3 ${docked ? "w-full" : "flex-1"}`}>
      <LanguageSwitcher/>
      <Button size="icon-lg" className="relative z-[1] rounded-full [--neu-depth:0.5]" onClick={toggleTheme}
              aria-label={dark ? t.switchToLight : t.switchToDark}>
        {dark ? <Sun/> : <Moon/>}
      </Button>
      </div>
      </div>
      {pathname === "/" && scrolled && <SectionNav current={section}/>}
    </header>
  );
};

export default SiteHeader;
