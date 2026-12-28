import {useEffect} from "react";
import {flushSync} from "react-dom";
import {useLocation, useNavigate, type NavigateFunction} from "react-router-dom";
import {motionOk} from "@/motion";
import {rank, steps} from "@/pageOrder";

// One step slides sideways. Skipped pages riffle past like a book.
const turnTo = async (from: string, to: string, navigate: NavigateFunction) => {
  const pages = steps(from, to);
  const root = document.documentElement;
  const single = pages.length === 1;
  root.classList.add("nav-slide");
  root.classList.toggle("nav-book", !single);
  root.classList.toggle("nav-back", rank(to) < rank(from));
  try {
    for (const [i, path] of pages.entries()) {
      const last = i === pages.length - 1;
      root.style.setProperty("--dur", single ? "1100ms" : last ? "600ms" : i === 0 ? "300ms" : "200ms");
      root.style.setProperty("--ease", single ? "cubic-bezier(0.65, 0, 0.35, 1)"
        : last ? "cubic-bezier(0.2, 0.6, 0.3, 1)" : i === 0 ? "cubic-bezier(0.4, 0, 1, 1)" : "linear");
      const transition = document.startViewTransition(() => {
        // The first step adds a history entry and the rest replace it, so Back returns to where you were.
        flushSync(() => navigate(path, {replace: i > 0}));
        window.scrollTo(0, 0);
      });
      // The browser may skip the animation (a resized window, say); the page changes regardless.
      transition.ready.catch(() => {});
      await transition.finished;
    }
  } finally {
    root.classList.remove("nav-slide", "nav-book", "nav-back");
  }
};

const PageTransition = () => {
  const navigate = useNavigate();
  const {pathname} = useLocation();
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      const to = link?.getAttribute("href");
      if (!link || !to?.startsWith("/") || to.startsWith("/assets") || link.target || link.hasAttribute("download")) return;
      // Section chips scroll down the same page.
      if (to.split("#")[0] === pathname) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // Article covers keep their growing picture.
      if (link.closest(".page") && link.querySelector("img") && !to.startsWith("/presentations")) return;
      if (link.hasAttribute("data-grow")) return;
      // On touch, the first tap on a closed cover only opens it.
      const cover = link.closest(".cover-strip li");
      if (cover && !cover.hasAttribute("data-open") && (event as PointerEvent).pointerType === "touch") return;
      if (!document.startViewTransition || !motionOk()) return;
      event.preventDefault();
      event.stopPropagation();
      if (!document.documentElement.classList.contains("nav-slide")) void turnTo(pathname, to, navigate);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate, pathname]);
  return null;
};

export default PageTransition;
