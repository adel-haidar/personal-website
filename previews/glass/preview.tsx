import {StrictMode, useEffect, useState} from "react";
import {createRoot} from "react-dom/client";
import {MemoryRouter} from "react-router-dom";
import App from "../../src/App";
import "./glass.css";

const modes = [["", "Current"], ["controls", "Glass controls"], ["all", "Glass everywhere"]];

const Switcher = () => {
  const [mode, setMode] = useState("controls");
  useEffect(() => { document.documentElement.dataset.glass = mode; }, [mode]);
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
