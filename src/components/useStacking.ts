import {useEffect, useRef, type FocusEvent} from "react";
import {motionOk, scrollToSheet} from "@/motion";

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
    // Push-back: a sheet shrinks and darkens by how far the next one has risen over the window.
    const push = () => {
      const top = header?.offsetHeight ?? 0;
      sheets.slice(0, -1).forEach((sheet, i) => {
        const risen = (innerHeight - sheets[i + 1].getBoundingClientRect().top) / (innerHeight - top);
        const p = motionOk() ? Math.max(0, Math.min(1, risen)) : 0;
        sheet.style.transformOrigin = `50% ${top - parseFloat(sheet.style.top || "0")}px`;
        sheet.style.transform = p ? `scale(${1 - p * 0.09})` : "";
        sheet.style.filter = p ? `brightness(${1 - p * 0.35})` : "";
      });
    };
    addEventListener("scroll", push, {passive: true});
    const resize = new ResizeObserver(() => { place(); push(); });
    [header, ...sheets].forEach((element) => element && resize.observe(element));
    addEventListener("resize", place);
    return () => {
      resize.disconnect();
      removeEventListener("resize", place);
      removeEventListener("scroll", push);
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
