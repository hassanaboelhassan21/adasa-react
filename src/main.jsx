import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import router from "./router";
import { LangProvider } from "./context/LangContext";
import { DataProvider } from "./context/DataContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LangProvider>
      <DataProvider>
        <RouterProvider router={router} />
      </DataProvider>
    </LangProvider>
  </StrictMode>,
);
