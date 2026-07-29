import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@/providers/ThemeProvider";
import Overlay from "./OverlayView";
import "./App.css";


ReactDOM.createRoot(document.getElementById("root")!).render(
    <ThemeProvider>
        <Overlay />
    </ThemeProvider>
);