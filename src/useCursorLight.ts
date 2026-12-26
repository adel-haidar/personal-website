import {useEffect} from "react";

// Moves neu's light source to the pointer, so every shadow falls away from the cursor.
export const useCursorLight = () => {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const dx = event.clientX - innerWidth / 2;
        const dy = event.clientY - innerHeight / 2;
        root.style.setProperty("--neu-light-angle", `${Math.atan2(dx, -dy)}rad`);
      });
    };
    addEventListener("pointermove", onMove, {passive: true});
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      root.style.removeProperty("--neu-light-angle");
    };
  }, []);
};
