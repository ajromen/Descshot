import "./App.css";
import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import { Config } from "../src-tauri/bindings/Config.ts";
import { Setup } from "./setup/Setup.tsx";
import { useTheme } from "@/providers/ThemeProvider.tsx";

function App() {
    const [config, setConfig] = useState<Config | null>(null);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        invoke<Config>("get_config").then((cfg) => {
            setConfig(cfg);
            setTheme(cfg.color_mode.type);
        });
    }, []);

    async function setFinalConfig(finalConfig: Config) {
        try {
            finalConfig.onboarding_complete = true;
            finalConfig.color_mode = { type: theme };

            await invoke("set_config", {
                newConfig: finalConfig,
            });

            setConfig(finalConfig);

            await invoke("show_overlay");
        } catch (err) {
            console.error("Failed to save config:", err);
        }
    }

    if (config == null) {
        return <div className="bg-background" />;
    }

    return (
        <Setup
            initialConfig={config}
            onComplete={setFinalConfig}
        />
    );
}

export default App;