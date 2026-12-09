import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import App from "./App.jsx";

const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin/analytics";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {!isAdmin && <Analytics />}
  </StrictMode>
);
