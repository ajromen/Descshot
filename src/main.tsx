import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import {ThemeProvider} from "@/screenshot/themes/ThemeProvider.tsx";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <ThemeProvider>
        <App/>
    </ThemeProvider>
);
