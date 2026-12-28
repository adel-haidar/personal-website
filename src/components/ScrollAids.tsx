import {useEffect, useLayoutEffect, useRef, useState, type RefObject} from "react";
import {Link, useLocation} from "react-router-dom";
import {useI18n} from "@/i18n";
import {links} from "@/components/Portrait";
import {motionOk, scrollToSheet} from "@/motion";

// Home page sections, in page order; the labels reuse the headings' translations.
const useSections = () => {
  const {t} = useI18n();
  return [
    ["about", t.aboutTitle], ["writing", t.writingTalks], ["skills", t.skillsTitle], ["certifications", t.certificationsTitle],
  ] as const;
};

// Follows the scroll position: the progress line is written straight to the DOM, the rest is state.
export const useScroll = (line: RefObject<HTMLDivElement>) => {
  const {pathname} = useLocation();
  const [state, setState] = useState({scrolled: false, docked: false, section: ""});

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (line.current) line.current.style.scale = `${max > 0 ? Math.min(1, scrollY / max) : 0} 1`;
      const portrait = document.querySelector(".portrait-photo");
      const sections = [...document.querySelectorAll<HTMLElement>("[data-section]")];
      // The section crossing the upper third is current; at the very bottom, the last one.
      const current = scrollY >= max - 2 ? sections.at(-1)
        : sections.filter((section) => section.getBoundingClientRect().top < innerHeight / 3).at(-1);
      // Pictures drift inside their frames as they cross the window.
      if (motionOk()) document.querySelectorAll<HTMLImageElement>("[data-drift]").forEach((image) => {
        const box = image.parentElement!.getBoundingClientRect();
        const passed = Math.max(0, Math.min(1, (innerHeight - box.top) / (innerHeight + box.height)));
        image.style.translate = `0 ${(passed - 1) * 100 / 6}%`;
      });
      const next = {
        scrolled: scrollY > 24,
        docked: portrait ? portrait.getBoundingClientRect().bottom < 90 : scrollY > 240,
        section: current?.id ?? "",
      };
      setState((old) => old.scrolled === next.scrolled && old.docked === next.docked && old.section === next.section ? old : next);
    };
    const schedule = () => { frame ||= requestAnimationFrame(read); };
    // Pages load their content after the route changes, which changes the height.
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    addEventListener("scroll", schedule, {passive: true});
    addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [pathname, line]);

  return state;
};

// The photo flies from the big portrait into the header and then opens the contact links.
export const DockedPhoto = () => {
  const {t} = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const from = document.querySelector(".portrait-photo")?.getBoundingClientRect();
    const to = photo.current?.getBoundingClientRect();
    if (!to || !motionOk()) return;
    const start = from
      ? `translate(${from.x + from.width / 2 - to.x - to.width / 2}px, ${from.y + from.height / 2 - to.y - to.height / 2}px) scale(${from.width / to.width})`
      : "translateY(-12px) scale(0.6)";
    photo.current!.animate([{transform: start, opacity: from ? 1 : 0}, {transform: "none", opacity: 1}],
      {duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)"});
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => !root.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div ref={root} className="relative"
         onKeyDown={(event) => {
           if (event.key !== "Escape") return;
           // The menu is removed once closed, so focus goes back to the photo first.
           root.current?.querySelector("button")?.focus();
           setOpen(false);
         }}
         onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}>
      <button type="button" className="block rounded-full" aria-expanded={open} aria-label={t.getInTouch}
              onClick={() => setOpen(!open)}>
        <img ref={photo} src="/assets/portrait.jpg" alt="" className="relative z-10 size-9 rounded-full object-cover sm:size-11"/>
      </button>
      {open && (
        <ul aria-label={t.linksList} className="docked-menu neu neu-convex [--neu-depth:0.6]">
          {links.map(({label: key, href, Icon, newTab}) => (
            <li key={key}>
              <a href={href} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:underline"
                 {...(newTab && {target: "_blank", rel: "noopener noreferrer"})}>
                <Icon className="size-4" aria-hidden="true"/>{key === "viewCv" || key === "emailMe" ? t[key] : key}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export const SectionNav = ({current}: {current: string}) => {
  const sections = useSections();
  const {pathname} = useLocation();
  const list = useRef<HTMLUListElement>(null);

  // On narrow screens the row scrolls sideways; keep the current chip in sight without moving the page.
  useEffect(() => {
    const row = list.current;
    const chip = row?.querySelector("[aria-current]");
    if (!row || !chip) return;
    const [a, b] = [row.getBoundingClientRect(), chip.getBoundingClientRect()];
    row.scrollBy({left: b.left + b.width / 2 - a.left - a.width / 2, behavior: motionOk() ? "smooth" : "auto"});
  }, [current]);

  return (
    <nav aria-label="Sections" className="section-nav">
      <ul ref={list}>
        {sections.map(([id, label]) => (
          <li key={id}>
            <Link to={{pathname, hash: id}} replace aria-current={current === id ? "location" : undefined}
                  onClick={(event) => {
                    // A modified click opens a new tab, as links do.
                    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                    event.preventDefault();
                    const sheet = document.getElementById(id);
                    if (sheet) scrollToSheet(sheet);
                  }}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
