import {useEffect, useRef, type FocusEvent} from "react";
import {scrollToSheet} from "@/motion";

// Each section sticks under the header and the next one slides over it. A section taller than the window
// sticks only once its end is in view, so nothing is hidden before it could be read.
export const useStacking = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const sheets = [...root.current!.querySelectorAll<HTMLElement>(":scope > .sheet")];
    const place = () => {
      const top = header?.offsetHeight ?? 0;
      // The last sheet leaves room for what follows it, so it is still whole at the very bottom of the page.
      const below = document.documentElement.scrollHeight - scrollY - root.current!.getBoundingClientRect().bottom;
      const last = sheets.at(-1)!;
      last.style.minHeight = matchMedia("(prefers-reduced-motion: reduce)").matches ? "" : `${innerHeight - top - below}px`;
      sheets.forEach((sheet) => { sheet.style.top = `${Math.min(top, innerHeight - sheet.offsetHeight)}px`; });
    };
    const resize = new ResizeObserver(place);
    [header, ...sheets].forEach((element) => element && resize.observe(element));
    addEventListener("resize", place);
    return () => {
      resize.disconnect();
      removeEventListener("resize", place);
    };
  }, []);

  // Tabbing back into a covered section uncovers it.
  const onFocus = (event: FocusEvent) => {
    const target = event.target as HTMLElement;
    const sheet = target.closest<HTMLElement>(".sheet");
    if (!sheet || !target.matches(":focus-visible")) return;
    const box = target.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    if (hit && !sheet.contains(hit) && !hit.closest(".site-header")) scrollToSheet(sheet);
  };

  return {ref: root, onFocus};
};
