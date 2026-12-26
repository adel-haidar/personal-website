import {createRoot} from "react-dom/client";
import {StrictMode} from "react";
import "@fontsource-variable/archivo/wdth.css";
import App from "./App.tsx";
import {BrowserRouter} from "react-router-dom";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
)
