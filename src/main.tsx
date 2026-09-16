import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import CharactersPage from "./pages/CharactersPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <CharactersPage />
  </StrictMode>,
);
