import {useEffect, useState} from "react";
import {useI18n} from "@/i18n";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>";
const DURATION = 1200;

// Scrambled letters that settle into `text` from left to right, on load and whenever the text changes.
// Arabic letters join, so scrambling would break their shapes; there the text fades in instead.
const Decode = ({text}: {text: string}) => {
  const {rtl} = useI18n();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (rtl || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    const started = performance.now();
    let frame = 0;
    let lastDraw = 0;
    const step = (now: number) => {
      const settled = Math.floor(((now - started) / DURATION) * text.length);
      if (settled >= text.length) {
        setShown(text);
        return;
      }
      // New glyphs every 50ms: any faster reads as noise.
      if (now - lastDraw > 50) {
        lastDraw = now;
        setShown([...text].map((char, i) =>
          i < settled || char === " " ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join(""));
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [text, rtl]);

  if (rtl) return <span key={text} className="decode-fade">{text}</span>;
  return (
    <span className="relative inline-block">
      <span className="sr-only">{text}</span>
      {/* The invisible copy holds the final width, so nothing shifts while the letters change. */}
      <span aria-hidden="true" className="invisible">{text}</span>
      <span aria-hidden="true" className="absolute inset-y-0 start-0">{shown}</span>
    </span>
  );
};

export default Decode;
