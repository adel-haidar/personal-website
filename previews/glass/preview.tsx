import {StrictMode, useEffect, useState} from "react";
import {createRoot} from "react-dom/client";
import {MemoryRouter} from "react-router-dom";
import App from "../../src/App";
import "./glass.css";
import "./styles.css";

// [id, label]: ids starting with "glass-" drive glass.css, the others styles.css.
const modes = [["", "Current"], ["glass-controls", "Your mix"], ["depth", "Mix + card depth"], ["liquid", "Liquid fill"], ["glass-all", "Glass everywhere"], ["flat", "Flat"],
  ["glassmorphism", "Glassmorphism"], ["brutal", "Neo-brutalism"], ["bento", "Bento"], ["editorial", "Editorial"], ["soviet", "Soviet"]];

const Switcher = () => {
  const [mode, setMode] = useState("liquid");
  useEffect(() => {
    const {dataset} = document.documentElement;
    // "depth" is the chosen mix plus the card depth rules.
    const applied = mode === "depth" || mode === "liquid" ? "glass-controls" : mode;
    const glass = applied.startsWith("glass-");
    dataset.glass = glass ? applied.slice(6) : "";
    if (applied && !glass) dataset.style = applied; else delete dataset.style;
    dataset.depth = String(mode === "depth" || mode === "liquid");
    dataset.liquid = String(mode === "liquid");
    // Layout changes between styles, so let the sticky sheets re-measure.
    dispatchEvent(new Event("resize"));
  }, [mode]);
  return (
    <div className="preview-switch" role="group" aria-label="Preview style">
      {modes.map(([id, label]) =>
        <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{label}</button>)}
      {/* Refraction lens: only Chromium applies an SVG filter to the backdrop. */}
      <svg width="0" height="0" aria-hidden="true">
        <filter id="lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.03" numOctaves="1" seed="4" result="noise"/>
          <feGaussianBlur in="noise" stdDeviation="2" result="soft"/>
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="28" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </svg>
    </div>
  );
};

if ((navigator as {userAgentData?: {brands: {brand: string}[]}}).userAgentData?.brands.some((b) => b.brand === "Chromium"))
  document.documentElement.classList.add("lens");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MemoryRouter><App/></MemoryRouter>
    <Switcher/>
  </StrictMode>,
);
