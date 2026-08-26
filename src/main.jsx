import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PainelDeConvocacao from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PainelDeConvocacao />
  </StrictMode>
);
