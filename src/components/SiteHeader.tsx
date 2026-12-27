import {useEffect, useRef, useState, type MouseEvent} from "react";
import {flushSync} from "react-dom";
import {Link, NavLink, useLocation} from "react-router-dom";
import {Moon, Sun} from "lucide-react";
import {MotionConfig, motion} from "motion/react";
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
      <div className="header-row relative mx-auto flex w-full max-w-6xl items-center justify-between gap-1 px-2 sm:gap-3 sm:px-6">
      <div className="header-slot shrink-0">
        {docked ? <DockedPhoto/> : (
          <Link to="/" aria-label={t.nav.home} className="neu neu-convex flex size-11 items-center justify-center rounded-full font-serif text-xl">
            {t.monogram}
          </Link>
        )}
      </div>
      <MotionConfig reducedMotion="user">
      <nav aria-label="Main" className="relative z-[1] neu-pressed flex gap-0.5 rounded-full p-1 sm:gap-1 sm:p-1.5 [--neu-depth:0.35]">
        {links.map(({to, label, more}) => (
          <NavLink key={to} to={to} end={to === "/"}
                   className="nav-link relative rounded-full px-1.5 py-1.5 text-[0.6875rem] min-[24rem]:text-xs sm:px-2 sm:text-sm font-medium text-(--neu-text-muted) sm:px-4 aria-[current=page]:text-(--neu-text)">
            {({isActive}) => <>
              {/* One raised pill, which slides to whichever page is current. */}
              {isActive && <motion.span layoutId="nav-pill" aria-hidden="true" className="nav-pill"
                                        transition={{type: "spring", stiffness: 420, damping: 34}}/>}
              <span className="relative">{label}<span className="hidden md:inline">{more}</span></span>
            </>}
          </NavLink>
        ))}
      </nav>
      </MotionConfig>
      <div className="header-tools flex shrink-0 items-center gap-1 sm:gap-3">
      <LanguageSwitcher/>
      <Button size="icon-lg" className="relative z-[1] rounded-full [--neu-depth:0.5]" onClick={toggleTheme}
              aria-label={dark ? t.switchToLight : t.switchToDark}>
        <span key={String(dark)} className="theme-icon">{dark ? <Sun/> : <Moon/>}</span>
      </Button>
      </div>
      </div>
      {pathname === "/" && scrolled && <SectionNav current={section}/>}
    </header>
  );
};

export default SiteHeader;
