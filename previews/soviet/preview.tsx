import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {MemoryRouter} from "react-router-dom";
import App from "../../src/App";

// The preview opens in Soviet mode; the theme button still cycles through all three.
document.documentElement.classList.remove("dark");
document.documentElement.classList.add("soviet");
createRoot(document.getElementById("root")!).render(<StrictMode><MemoryRouter><App/></MemoryRouter></StrictMode>);
