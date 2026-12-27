import {StrictMode, useEffect} from "react";
import {createRoot} from "react-dom/client";
import {flushSync} from "react-dom";
import {MemoryRouter, useLocation, useNavigate} from "react-router-dom";
import App from "../../src/App";
import {motionOk} from "../../src/motion";
import "../glass/glass.css";
import "./slide.css";

// Menu order decides the direction: further right slides in from the right, going back reverses.
const order = ["/", "/tech-articles", "/language-learning", "/presentations", "/side-projects"];
const rank = (path: string) => {
  const section = order.findLastIndex((p) => path === p || path.startsWith(p + "/"));
  return section < 0 ? order.length : section + (path === order[section] ? 0 : 0.5);
};

// Skipping menu pages is time travel: a warp through each page on the way. One step just slides.
const scrollThrough = async (to: string, from: string, navigate: (path: string, options?: {replace: boolean}) => void) => {
  const [a, b] = [rank(from), rank(to)];
  const between = b < order.length ? order.filter((_, i) => i > Math.min(a, b) && i < Math.max(a, b)) : [];
  const steps = [...(b < a ? between.reverse() : between), to];
  const root = document.documentElement;
  root.classList.add("nav-slide");
  root.classList.toggle("nav-back", b < a);
  for (const [i, path] of steps.entries()) {
    const single = steps.length === 1;
    const last = i === steps.length - 1;
    root.classList.toggle("nav-warp", !single);
    root.style.setProperty("--dur", single ? "1100ms" : last ? "800ms" : i === 0 ? "450ms" : "260ms");
    root.style.setProperty("--ease", single ? "cubic-bezier(0.65, 0, 0.35, 1)"
      : last ? "cubic-bezier(0.1, 0.6, 0.2, 1)" : i === 0 ? "cubic-bezier(0.5, 0, 1, 1)" : "linear");
    await document.startViewTransition(() => {
      flushSync(() => navigate(path, {replace: i < steps.length - 1}));
      scrollTo(0, 0);
    }).finished;
  }
  root.classList.remove("nav-slide", "nav-back", "nav-warp");
};

const Slide = () => {
  const navigate = useNavigate();
  const {pathname} = useLocation();
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      const to = link?.getAttribute("href");
      if (!link || !to?.startsWith("/") || to.startsWith("/assets") || to === pathname || link.target) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // Article covers keep their growing picture.
      if (link.closest(".page") && link.querySelector("img") && !to.startsWith("/presentations")) return;
      // On touch, the first tap on a closed cover only opens it.
      const cover = link.closest(".cover-strip li");
      if (cover && !cover.hasAttribute("data-open") && (event as PointerEvent).pointerType === "touch") return;
      if (!document.startViewTransition || !motionOk()) return;
      event.preventDefault();
      event.stopPropagation();
      const root = document.documentElement;
      if (root.classList.contains("nav-slide")) return;
      scrollThrough(to, pathname, navigate);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate, pathname]);
  return null;
};

document.documentElement.dataset.glass = "controls";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MemoryRouter><App/><Slide/></MemoryRouter>
  </StrictMode>,
);
