import {useEffect, useRef, type FocusEvent} from "react";
import {motionOk, scrollToSheet} from "@/motion";
import {css, cut, fold, type Point} from "@/peel";

// Each section sticks under the header while its corner peels away like paper, uncovering the next one, which
// already lies underneath. A section taller than the window sticks only once its end is in view.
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
    // The folded-back paper. Only one page peels at a time, so they share it.
    const flap = document.createElement("div");
    flap.className = "peel-flap";
    flap.setAttribute("aria-hidden", "true");
    const paper = flap.appendChild(document.createElement("div"));
    document.body.append(flap);
    sheets.forEach((sheet, i) => { sheet.style.zIndex = String(sheets.length - i); });

    const peel = () => {
      const top = header?.offsetHeight ?? 0;
      const rtl = document.documentElement.dir === "rtl";
      // How far each sheet has been moved up, to sit under the one peeling off it.
      const lifted = sheets.map((sheet) => parseFloat(sheet.style.translate.split(" ")[1] ?? "0"));
      const boxes = sheets.map((sheet) => sheet.getBoundingClientRect());
      const shift = sheets.map(() => 0);
      const clips = sheets.map(() => "");
      let folded: Point[] = [];
      let at = 0;
      if (motionOk()) sheets.slice(0, -1).forEach((_, i) => {
        const box = boxes[i];
        const height = Math.min(box.bottom, innerHeight) - top;
        const ahead = boxes[i + 1].top - lifted[i + 1] - top;
        if (height <= 0 || ahead >= height) return;
        if (ahead <= 0) {
          clips[i] = "inset(100%)";
          return;
        }
        shift[i + 1] = -ahead;
        const {width} = box;
        const c = (ahead / height) * (width + height);
        // Worked out with the corner at the bottom right, then mirrored for right-to-left.
        const mirror = (polygon: Point[]): Point[] => rtl ? polygon.map(([x, y]) => [width - x, y]) : polygon;
        const page: Point[] = [[0, 0], [width, 0], [width, height], [0, height]];
        const above = top - box.top;
        clips[i] = css(mirror(cut(page, c, 1)).map(([x, y]) => [x, y + above]));
        folded = mirror(fold(cut(page, c, -1), c)).map(([x, y]) => [x + box.left, y + top]);
        at = (c + top + (rtl ? document.documentElement.clientWidth - box.right : box.left)) / Math.SQRT2;
      });
      sheets.forEach((sheet, i) => {
        sheet.style.clipPath = clips[i];
        sheet.style.translate = shift[i] ? `0 ${shift[i]}px` : "";
      });
      flap.hidden = !folded.length;
      paper.style.clipPath = css(folded);
      paper.style.setProperty("--fold", `${at}px`);
    };

    const resize = new ResizeObserver(() => { place(); peel(); });
    addEventListener("scroll", peel, {passive: true});
    addEventListener("resize", peel);
    [header, ...sheets].forEach((element) => element && resize.observe(element));
    addEventListener("resize", place);
    return () => {
      resize.disconnect();
      removeEventListener("resize", place);
      removeEventListener("scroll", peel);
      removeEventListener("resize", peel);
      flap.remove();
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
