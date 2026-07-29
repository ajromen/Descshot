import "./App.css";
import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import { Config } from "../src-tauri/bindings/Config.ts";
import { Setup } from "./setup/Setup.tsx";
import { useTheme } from "@/providers/ThemeProvider.tsx";

function SetupApp() {
    const [config, setConfig] = useState<Config | null>(null);
    const { theme, setTheme } = useTheme();


    useEffect(() => {
        invoke<Config>("get_config").then(async (cfg) => {
            setConfig(cfg);
            setTheme(cfg.color_mode.type)

            await invoke("show_setup");
        });
    }, []);


    async function setFinalConfig(finalConfig: Config) {
        finalConfig.onboarding_complete = true;
        finalConfig.color_mode = { type: theme };

        await invoke("set_config", {
            newConfig: finalConfig,
        });

        await invoke("show_overlay");
        await invoke("close_setup");
    }

    if (!config) {
        return null;
    }

    return (
        <Setup
            initialConfig={config}
            onComplete={setFinalConfig}
        />
    );
}

export default SetupApp;