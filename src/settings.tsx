import ReactDOM from "react-dom/client";
import "./App.css";
import SettingsApp from "@/settings/SettingsApp.tsx";
import {ColorModeProvider} from "@/setup/providers/ColorModeProvider.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <ColorModeProvider>

        <SettingsApp/>
    </ColorModeProvider>
);