import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

document.documentElement.classList.add("js");

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Hydrate prerendered HTML in production; render fresh in dev.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
