import ReactDOM from "react-dom/client";
// import { ColorModeProvider } from "@/providers/ColorModeProvider.tsx";
import App from "./App.tsx";
import "./App.css";
import {resolveTheme} from "@/themes/themes.ts";

export const UI = resolveTheme("material");

ReactDOM.createRoot(document.getElementById("root")!).render(
    // <ColorModeProvider>
        <App />
    // </ColorModeProvider>
);