import "./App.css";
import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { useEffect, useState } from "react";
import { Config } from "../src-tauri/bindings/Config.ts";
import { Setup } from "./setup/Setup.tsx";
import { useTheme } from "@/providers/ThemeProvider.tsx";

function App() {
    const [config, setConfig] = useState<Config | null>(null);
    const [firstRun, setFirstRun] = useState<boolean | null>(null);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        invoke<Config>("get_config").then((cfg) => {
            setConfig(cfg);
            setFirstRun(!cfg.onboarding_complete);
            if (!cfg.onboarding_complete) return;
            setTheme(cfg.color_mode.type);
        });
    }, []);


    useEffect(() => {
        if (firstRun === false) {
            (async () => {
                try {
                    await invoke("show_overlay");
                    await getCurrentWindow().hide(); // hide the main window
                } catch (err) {
                    console.error("Failed to show overlay:", err);
                }
            })();
        }
    }, [firstRun]);

    async function setFinalConfig(finalConfig: Config) {
        try {
            finalConfig.onboarding_complete = true;
            finalConfig.color_mode = { type: theme };
            await invoke("set_config", { newConfig: finalConfig });
            setConfig(finalConfig);
            setFirstRun(false);
        } catch (err) {
            console.error("Failed to save config:", err);
        }
    }

    if (config == null || firstRun == null) {
        return <div className="bg-background"></div>;
    }

    if (firstRun) {
        return <Setup initialConfig={config} onComplete={setFinalConfig} />;
    }

    return <div className="bg-semi-transparent"></div>;
}

export default App;