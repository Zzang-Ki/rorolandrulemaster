import "@fontsource/bagel-fat-one/korean-400.css";
import "@fontsource/bagel-fat-one/latin-400.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { keepStorage } from "../core/db";
import { App } from "./App";
import { startOffline } from "./offline";
import "../ui/styles.css";

startOffline();
void keepStorage();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
