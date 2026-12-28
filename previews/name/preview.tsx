import {StrictMode, useState} from "react";
import {createRoot} from "react-dom/client";
import {MemoryRouter} from "react-router-dom";
import App from "../../src/App";

// Preview only: switch the name between the two proposals and today's look.
const styles = {
  Tinted: "",
  Pressed: `
    h1 { filter: drop-shadow(-2px -2px 2px oklch(1 0 0 / .95)) drop-shadow(4px 4px 6px oklch(.45 .05 260 / .45)); }
    .dark h1 { filter: drop-shadow(-1.5px -1.5px 1px oklch(1 0 0 / .2)) drop-shadow(4px 4px 6px oklch(0 0 0 / .6)); }
    .signature.signature { background: oklch(.55 .06 258); }
    .dark .signature.signature { background: oklch(.62 .05 255); }`,
  Today: `
    .signature.signature { background: oklch(.27 0 0); }
    .dark .signature.signature { background: oklch(.96 0 0); }`,
};

const Switcher = () => {
  const [pick, setPick] = useState<keyof typeof styles>("Tinted");
  return (
    <div style={{position: "fixed", bottom: 12, left: 0, right: 0, zIndex: 99, display: "flex", justifyContent: "center", gap: 6}}>
      <style>{styles[pick]}</style>
      {(Object.keys(styles) as (keyof typeof styles)[]).map(name =>
        <button key={name} onClick={() => setPick(name)} aria-pressed={pick === name}
                style={{padding: "8px 14px", borderRadius: 99, border: "1px solid #8888", font: "600 13px system-ui",
                  background: pick === name ? "#2f4fa8" : "#fff", color: pick === name ? "#fff" : "#111"}}>{name}</button>)}
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<StrictMode><MemoryRouter><App/><Switcher/></MemoryRouter></StrictMode>);
