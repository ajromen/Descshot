import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./App.css";
import { ColorModeProvider } from "./setup/providers/ColorModeProvider.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <ColorModeProvider>
        <App />
    </ColorModeProvider>
);