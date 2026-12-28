import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { normalizePath } from "./constants/seo";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Reuse the prerendered HTML only when it was built for this exact page.
// ?product= pre-fills the enquiry form, so that page has to render fresh.
const prerendered =
  root.dataset.path === normalizePath(window.location.pathname) &&
  !new URLSearchParams(window.location.search).has("product");

if (prerendered) hydrateRoot(root, app);
else createRoot(root).render(app);
