import {useEffect, useRef, type FocusEvent} from "react";
import {scrollToSheet} from "@/motion";

// Each section sticks under the header and the next one slides over it. A section taller than the window
// sticks only once its end is in view, so nothing is hidden before it could be read.
export const useStacking = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const sheets = [...root.current!.querySelectorAll<HTMLElement>(".sheet")];
    const place = () => sheets.forEach((sheet) => {
      sheet.style.top = `${Math.min(header?.offsetHeight ?? 0, innerHeight - sheet.offsetHeight)}px`;
    });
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
