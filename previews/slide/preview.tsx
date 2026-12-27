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
      root.classList.add("nav-slide");
      root.classList.toggle("nav-back", rank(to) < rank(pathname));
      document.startViewTransition(() => {
        flushSync(() => navigate(to));
        scrollTo(0, 0);
      }).finished.finally(() => root.classList.remove("nav-slide", "nav-back"));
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
